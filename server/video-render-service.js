const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SERVER_DIR = __dirname;
const DEFAULT_PORT = 8787;
const DEFAULT_DURATION_MS = 6000;
const DEFAULT_FPS = 30;
const MAX_DURATION_MS = 12000;
const MAX_FPS = 30;
const MIN_FPS = 10;
const PAYLOAD_LIMIT = Number(process.env.POSTERBANAO_RENDER_BODY_LIMIT || 8 * 1024 * 1024);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json'
};

class RenderQueue {
  constructor(maxConcurrent) {
    this.maxConcurrent = maxConcurrent;
    this.active = 0;
    this.pending = [];
  }

  run(task) {
    return new Promise((resolve, reject) => {
      this.pending.push({ task, resolve, reject });
      this.next();
    });
  }

  next() {
    if (this.active >= this.maxConcurrent || this.pending.length === 0) return;

    const item = this.pending.shift();
    this.active += 1;
    item.task()
      .then(item.resolve, item.reject)
      .finally(() => {
        this.active -= 1;
        this.next();
      });
  }
}

function loadConfig(overrides = {}) {
  return {
    port: Number(process.env.PORT || process.env.POSTERBANAO_RENDER_PORT || DEFAULT_PORT),
    host: process.env.POSTERBANAO_RENDER_HOST || '0.0.0.0',
    publicBaseUrl: process.env.POSTERBANAO_PUBLIC_BASE_URL || '',
    chromePath: process.env.CHROME_PATH || process.env.POSTERBANAO_CHROME_PATH || '',
    ffmpegPath: process.env.FFMPEG_PATH || process.env.POSTERBANAO_FFMPEG_PATH || 'ffmpeg',
    authToken: process.env.POSTERBANAO_RENDER_TOKEN || '',
    corsOrigin: process.env.POSTERBANAO_CORS_ORIGIN || '*',
    maxConcurrent: Number(process.env.POSTERBANAO_RENDER_CONCURRENCY || 1),
    rateLimitWindowMs: Number(process.env.POSTERBANAO_RATE_LIMIT_WINDOW_MS || 60_000),
    rateLimitMax: Number(process.env.POSTERBANAO_RATE_LIMIT_MAX || 20),
    renderTimeoutMs: Number(process.env.POSTERBANAO_RENDER_TIMEOUT_MS || 180_000),
    ...overrides
  };
}

function json(res, status, data, headers = {}) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    ...headers
  });
  res.end(JSON.stringify(data));
}

function errorJson(res, status, code, message, details) {
  json(res, status, {
    ok: false,
    error: { code, message, details: details || undefined }
  });
}

function applyCors(req, res, config) {
  res.setHeader('access-control-allow-origin', config.corsOrigin);
  res.setHeader('access-control-allow-methods', 'GET,POST,OPTIONS');
  res.setHeader('access-control-allow-headers', 'content-type,authorization');
  res.setHeader('access-control-expose-headers', 'x-render-job-id,x-render-duration-ms,content-disposition');
  res.setHeader('vary', 'origin');
}

function safeFilePart(value, fallback = 'invite') {
  return (value || fallback)
    .toString()
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .substring(0, 40) || fallback;
}

function clampNumber(value, fallback, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function isPlainObject(value) {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function validatePayload(payload) {
  if (!isPlainObject(payload)) throw new Error('Request body must be a JSON object');
  if (typeof payload.templateId !== 'string' || !payload.templateId.trim()) {
    throw new Error('templateId is required');
  }
  if (!isPlainObject(payload.profile)) throw new Error('profile is required');
  if (typeof payload.profile.shopName !== 'string' || !payload.profile.shopName.trim()) {
    throw new Error('profile.shopName is required');
  }
  if (payload.design !== null && payload.design !== undefined && !isPlainObject(payload.design)) {
    throw new Error('design must be an object when provided');
  }

  const durationMs = clampNumber(payload.durationMs, DEFAULT_DURATION_MS, 1000, MAX_DURATION_MS);
  const fps = clampNumber(payload.fps, DEFAULT_FPS, MIN_FPS, MAX_FPS);
  const quality = clampNumber(payload.quality, 0.92, 0.72, 0.96);

  return {
    templateId: payload.templateId.trim(),
    profile: payload.profile,
    design: payload.design || null,
    withWatermark: payload.withWatermark === true,
    durationMs,
    fps,
    quality,
    filename: safeFilePart(payload.filename || payload.profile.shopName || payload.templateId, 'invite')
  };
}

function readBody(req, limit = PAYLOAD_LIMIT) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error(`Payload too large. Limit is ${limit} bytes.`));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function findChrome(explicitPath) {
  const candidates = [
    explicitPath,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].filter(Boolean);

  const found = candidates.find(candidate => fs.existsSync(candidate));
  if (!found) {
    throw new Error('Chrome or Edge was not found. Set CHROME_PATH or POSTERBANAO_CHROME_PATH.');
  }
  return found;
}

function waitForFile(file, timeoutMs) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const timer = setInterval(() => {
      if (fs.existsSync(file)) {
        clearInterval(timer);
        resolve();
      } else if (Date.now() - started > timeoutMs) {
        clearInterval(timer);
        reject(new Error(`Timed out waiting for ${file}`));
      }
    }, 50);
  });
}

async function launchChrome(config, rendererUrl) {
  const chromePath = findChrome(config.chromePath);
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'posterbanao-chrome-'));
  const args = [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--window-size=1080,1080',
    rendererUrl
  ];

  const child = spawn(chromePath, args, {
    stdio: ['ignore', 'ignore', 'pipe'],
    windowsHide: true
  });

  let stderr = '';
  child.stderr.on('data', chunk => {
    stderr += chunk.toString();
    if (stderr.length > 4000) stderr = stderr.slice(-4000);
  });

  const devToolsFile = path.join(userDataDir, 'DevToolsActivePort');
  try {
    await waitForFile(devToolsFile, 15_000);
    const [debugPort] = fs.readFileSync(devToolsFile, 'utf8').trim().split(/\r?\n/);
    return { child, userDataDir, debugPort: Number(debugPort), stderr };
  } catch (e) {
    child.kill();
    cleanupDir(userDataDir);
    throw new Error(`${e.message}${stderr ? `\nChrome stderr:\n${stderr}` : ''}`);
  }
}

function cleanupDir(dir) {
  try {
    if (!dir) return;
    const tempRoot = fs.realpathSync(os.tmpdir());
    const resolved = fs.existsSync(dir) ? fs.realpathSync(dir) : path.resolve(dir);
    if (resolved.startsWith(tempRoot)) {
      fs.rmSync(resolved, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 150
      });
    }
  } catch (e) {
    console.warn(`Temp cleanup skipped for ${dir}: ${e.message}`);
  }
}

function stopProcess(child, timeoutMs = 5000) {
  if (!child || child.exitCode !== null || child.killed) return Promise.resolve();

  return new Promise(resolve => {
    const timer = setTimeout(() => {
      try {
        child.kill('SIGKILL');
      } catch {}
      resolve();
    }, timeoutMs);

    child.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });

    try {
      child.kill();
    } catch {
      clearTimeout(timer);
      resolve();
    }
  });
}

async function connectPage(debugPort, rendererUrl) {
  const listUrl = `http://127.0.0.1:${debugPort}/json/list`;
  const started = Date.now();
  let page;

  while (Date.now() - started < 15_000) {
    const pages = await fetch(listUrl).then(res => res.json()).catch(() => []);
    page = pages.find(item => item.type === 'page' && item.url === rendererUrl) ||
      pages.find(item => item.type === 'page');
    if (page?.webSocketDebuggerUrl) break;
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  if (!page?.webSocketDebuggerUrl) {
    throw new Error('Could not connect to Chrome render page');
  }

  return createCdpClient(page.webSocketDebuggerUrl);
}

function createCdpClient(wsUrl) {
  let nextId = 1;
  const pending = new Map();
  const events = new Map();
  const ws = new WebSocket(wsUrl);

  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
      return;
    }

    const listeners = events.get(message.method);
    if (listeners) {
      listeners.splice(0).forEach(resolve => resolve(message.params || {}));
    }
  });

  const open = new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  function send(method, params = {}) {
    const id = nextId++;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
  }

  function waitFor(method, timeoutMs = 10_000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timed out waiting for ${method}`)), timeoutMs);
      const wrapped = (params) => {
        clearTimeout(timer);
        resolve(params);
      };
      const listeners = events.get(method) || [];
      listeners.push(wrapped);
      events.set(method, listeners);
    });
  }

  return {
    open,
    send,
    waitFor,
    close: () => ws.close()
  };
}

async function evaluate(client, expression, options = {}) {
  const result = await client.send('Runtime.evaluate', {
    expression,
    awaitPromise: options.awaitPromise !== false,
    returnByValue: options.returnByValue !== false
  });

  if (result.exceptionDetails) {
    const description = result.exceptionDetails.exception?.description ||
      result.exceptionDetails.text ||
      'Renderer evaluation failed';
    throw new Error(description);
  }

  return result.result?.value;
}

async function waitForRendererReady(client, timeoutMs = 15_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    const ready = await evaluate(client, 'typeof window.prepareVideoRender === "function"', {
      awaitPromise: false
    }).catch(() => false);
    if (ready) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('Render worker did not become ready');
}

function writeFrame(frameDir, index, dataUrl) {
  const match = dataUrl.match(/^data:image\/jpeg;base64,(.+)$/);
  if (!match) throw new Error('Renderer returned an invalid JPEG frame');
  const filename = path.join(frameDir, `frame-${String(index).padStart(5, '0')}.jpg`);
  fs.writeFileSync(filename, Buffer.from(match[1], 'base64'));
}

function runFfmpeg(config, frameDir, outputPath, fps, durationMs) {
  return new Promise((resolve, reject) => {
    const durationSeconds = (durationMs / 1000).toFixed(3);
    const args = [
      '-y',
      '-framerate', String(fps),
      '-i', path.join(frameDir, 'frame-%05d.jpg'),
      '-f', 'lavfi',
      '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100',
      '-t', durationSeconds,
      '-c:v', 'libx264',
      '-profile:v', 'high',
      '-level', '4.1',
      '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p',
      '-pix_fmt', 'yuv420p',
      '-r', String(fps),
      '-c:a', 'aac',
      '-b:a', '96k',
      '-shortest',
      '-movflags', '+faststart',
      outputPath
    ];

    const child = spawn(config.ffmpegPath, args, {
      stdio: ['ignore', 'ignore', 'pipe'],
      windowsHide: true
    });
    let stderr = '';

    child.stderr.on('data', chunk => {
      stderr += chunk.toString();
      if (stderr.length > 6000) stderr = stderr.slice(-6000);
    });
    child.on('error', reject);
    child.on('close', code => {
      if (code === 0) resolve();
      else reject(new Error(`FFmpeg failed with code ${code}.\n${stderr}`));
    });
  });
}

async function renderMp4(payload, config, baseUrl) {
  const jobId = crypto.randomUUID();
  const started = Date.now();
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), `posterbanao-render-${jobId}-`));
  const frameDir = path.join(workDir, 'frames');
  const outputPath = path.join(workDir, 'invite.mp4');
  fs.mkdirSync(frameDir, { recursive: true });

  let chrome;
  let client;
  try {
    const rendererUrl = `${baseUrl}/renderer`;
    chrome = await launchChrome(config, rendererUrl);
    client = await connectPage(chrome.debugPort, rendererUrl);
    await client.open;
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    await waitForRendererReady(client);
    await evaluate(client, `window.prepareVideoRender(${JSON.stringify(payload)})`);

    const frameCount = Math.max(1, Math.round((payload.durationMs / 1000) * payload.fps));
    for (let i = 0; i < frameCount; i += 1) {
      const progress = frameCount === 1 ? 1 : i / (frameCount - 1);
      const dataUrl = await evaluate(client, `window.renderVideoFrame(${progress}, ${payload.quality})`);
      writeFrame(frameDir, i, dataUrl);
    }

    await runFfmpeg(config, frameDir, outputPath, payload.fps, payload.durationMs);
    const buffer = fs.readFileSync(outputPath);
    return {
      jobId,
      buffer,
      filename: `${safeFilePart(payload.filename)}.mp4`,
      durationMs: Date.now() - started
    };
  } finally {
    if (client) client.close();
    await stopProcess(chrome?.child);
    cleanupDir(chrome?.userDataDir);
    cleanupDir(workDir);
  }
}

function serveStatic(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const routes = [
    { prefix: '/js/', root: path.join(ROOT, 'js') },
    { prefix: '/assets/', root: path.join(ROOT, 'assets') },
    { prefix: '/css/', root: path.join(ROOT, 'css') }
  ];

  if (url.pathname === '/renderer') {
    return sendFile(res, path.join(SERVER_DIR, 'renderer.html'));
  }

  const route = routes.find(item => url.pathname.startsWith(item.prefix));
  if (!route) return false;

  const relative = decodeURIComponent(url.pathname.slice(route.prefix.length));
  const target = path.resolve(route.root, relative);
  if (!target.startsWith(route.root) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
    return false;
  }

  return sendFile(res, target);
}

function sendFile(res, target) {
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, {
    'content-type': MIME_TYPES[ext] || 'application/octet-stream',
    'cache-control': 'no-store'
  });
  fs.createReadStream(target).pipe(res);
  return true;
}

function createRateLimiter(config) {
  const buckets = new Map();
  return function rateLimit(req) {
    const key = req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const bucket = buckets.get(key) || { count: 0, resetAt: now + config.rateLimitWindowMs };
    if (now > bucket.resetAt) {
      bucket.count = 0;
      bucket.resetAt = now + config.rateLimitWindowMs;
    }
    bucket.count += 1;
    buckets.set(key, bucket);
    return bucket.count <= config.rateLimitMax;
  };
}

function isAuthorized(req, config) {
  if (!config.authToken) return true;
  return req.headers.authorization === `Bearer ${config.authToken}`;
}

function withTimeout(promise, timeoutMs) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Render timed out after ${timeoutMs}ms`)), timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function createServer(config = loadConfig()) {
  const queue = new RenderQueue(Math.max(1, config.maxConcurrent));
  const rateLimit = createRateLimiter(config);
  let actualBaseUrl = '';

  const server = http.createServer(async (req, res) => {
    applyCors(req, res, config);
    res.setHeader('x-content-type-options', 'nosniff');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.url === '/health' && req.method === 'GET') {
      json(res, 200, {
        ok: true,
        service: 'posterbanao-video-renderer',
        mp4: true,
        authRequired: Boolean(config.authToken),
        concurrency: config.maxConcurrent
      });
      return;
    }

    if (serveStatic(req, res)) return;

    if (req.url !== '/api/render/video' || req.method !== 'POST') {
      errorJson(res, 404, 'not_found', 'Route not found');
      return;
    }

    if (!isAuthorized(req, config)) {
      errorJson(res, 401, 'unauthorized', 'Missing or invalid render token');
      return;
    }

    if (!rateLimit(req)) {
      errorJson(res, 429, 'rate_limited', 'Too many render requests');
      return;
    }

    try {
      const raw = await readBody(req);
      const payload = validatePayload(JSON.parse(raw));
      const result = await queue.run(() => withTimeout(
        renderMp4(payload, config, actualBaseUrl),
        config.renderTimeoutMs
      ));

      res.writeHead(200, {
        'content-type': 'video/mp4',
        'content-length': result.buffer.length,
        'content-disposition': `attachment; filename="${result.filename}"`,
        'cache-control': 'no-store',
        'x-render-job-id': result.jobId,
        'x-render-duration-ms': String(result.durationMs)
      });
      res.end(result.buffer);
    } catch (e) {
      const message = e instanceof SyntaxError ? 'Invalid JSON body' : e.message;
      const status = /Payload too large/i.test(message) ? 413 :
        /required|invalid|must/i.test(message) ? 400 :
          /timed out/i.test(message) ? 504 : 500;
      errorJson(res, status, status === 500 ? 'render_failed' : 'bad_request', message);
    }
  });

  server.on('listening', () => {
    const address = server.address();
    const port = typeof address === 'object' ? address.port : config.port;
    actualBaseUrl = config.publicBaseUrl || `http://127.0.0.1:${port}`;
  });

  return server;
}

function start() {
  const config = loadConfig();
  const server = createServer(config);
  server.listen(config.port, config.host, () => {
    const address = server.address();
    const port = typeof address === 'object' ? address.port : config.port;
    console.log(`PosterBanao render service listening on http://${config.host}:${port}`);
  });

  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => {
      server.close(() => process.exit(0));
    });
  }
}

if (require.main === module) {
  start();
}

module.exports = {
  createServer,
  loadConfig,
  validatePayload,
  renderMp4
};
