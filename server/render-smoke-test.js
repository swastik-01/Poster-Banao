const fs = require('fs');
const path = require('path');
const { createServer, loadConfig } = require('./video-render-service');

const ROOT = path.resolve(__dirname, '..');

function svgLogoDataUrl() {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160">',
    '<rect width="160" height="160" rx="32" fill="#111827"/>',
    '<text x="80" y="96" text-anchor="middle" font-family="Arial" font-size="54" font-weight="700" fill="#fbbf24">PB</text>',
    '</svg>'
  ].join('');
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

function listen(server, host, port) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      server.off('error', reject);
      resolve(server.address());
    });
  });
}

async function main() {
  const config = loadConfig({
    host: '127.0.0.1',
    port: 0,
    authToken: '',
    renderTimeoutMs: 180_000,
    rateLimitMax: 100
  });
  const server = createServer(config);

  try {
    const address = await listen(server, config.host, config.port);
    const baseUrl = `http://127.0.0.1:${address.port}`;

    const health = await fetch(`${baseUrl}/health`).then(res => res.json());
    if (!health.ok) throw new Error('Health check failed');

    const payload = {
      templateId: 'art_wow_haldi_sunlit_marigold',
      durationMs: 1200,
      fps: 12,
      quality: 0.82,
      withWatermark: false,
      profile: {
        shopName: 'PosterBanao Demo',
        phone: '98765 43210',
        address: 'Main Market',
        tagline: 'Wow Premium Haldi MP4 smoke',
        logoDataURL: svgLogoDataUrl()
      },
      design: null,
      filename: 'posterbanao_wow_haldi_smoke'
    };

    const response = await fetch(`${baseUrl}/api/render/video`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Render failed: HTTP ${response.status}\n${body}`);
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    const outDir = path.join(ROOT, 'tmp');
    fs.mkdirSync(outDir, { recursive: true });
    const outputPath = path.join(outDir, 'posterbanao-smoke.mp4');
    fs.writeFileSync(outputPath, buffer);

    if (buffer.length < 50_000) {
      throw new Error(`Rendered MP4 is suspiciously small: ${buffer.length} bytes`);
    }

    const jobId = response.headers.get('x-render-job-id');
    const renderDuration = response.headers.get('x-render-duration-ms');
    console.log(JSON.stringify({
      ok: true,
      jobId,
      renderDurationMs: Number(renderDuration),
      outputPath,
      bytes: buffer.length
    }, null, 2));
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
