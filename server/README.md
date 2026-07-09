# PosterBanao Video Render Service

Production MP4 generation for WhatsApp video invitations.

## Run Locally

```bash
npm run render:server
```

Health check:

```bash
curl http://127.0.0.1:8787/health
```

Smoke test:

```bash
npm run render:smoke
```

The smoke test writes `tmp/posterbanao-smoke.mp4`.

## Required Binaries

- Chrome or Microsoft Edge for headless canvas rendering.
- FFmpeg with `libx264` support for MP4 encoding.

Set explicit binary paths when deploying:

```bash
POSTERBANAO_CHROME_PATH=/usr/bin/google-chrome
POSTERBANAO_FFMPEG_PATH=/usr/bin/ffmpeg
```

## Environment

```bash
POSTERBANAO_RENDER_PORT=8787
POSTERBANAO_RENDER_HOST=0.0.0.0
POSTERBANAO_RENDER_TOKEN=change-this-token
POSTERBANAO_CORS_ORIGIN=https://your-app-domain.com
POSTERBANAO_RENDER_CONCURRENCY=1
POSTERBANAO_RATE_LIMIT_MAX=20
POSTERBANAO_RATE_LIMIT_WINDOW_MS=60000
POSTERBANAO_RENDER_TIMEOUT_MS=180000
```

`POSTERBANAO_RENDER_TOKEN` is optional for local development, but should be set in production.

## App Configuration

Set the deployed API in `js/config.js`:

```js
window.PosterBanaoConfig = {
  renderApiBaseUrl: 'https://render.your-domain.com',
  renderApiToken: ''
};
```

For private test builds, the same values can be set in browser storage:

```js
localStorage.setItem('posterbanao_render_api', 'https://render.your-domain.com');
localStorage.setItem('posterbanao_render_token', 'token-if-needed');
```

## API

`POST /api/render/video`

Headers:

```http
content-type: application/json
authorization: Bearer <POSTERBANAO_RENDER_TOKEN>
```

Body:

```json
{
  "templateId": "video_birthday_01",
  "profile": {
    "shopName": "Demo Events",
    "phone": "98765 43210",
    "address": "Main Market",
    "tagline": "Cards in minutes",
    "logoDataURL": null
  },
  "design": null,
  "durationMs": 6000,
  "fps": 30,
  "withWatermark": false,
  "filename": "birthday_invite"
}
```

Response: `video/mp4`.
