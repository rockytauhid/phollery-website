# syntax=docker/dockerfile:1

FROM oven/bun:1 AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

FROM oven/bun:1-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json

COPY <<'RUNNER' ./runner.mjs
import server from './dist/server/server.js';
import { join } from 'node:path';

const clientDir = join(import.meta.dir, 'dist/client');
const port = Number(process.env.PORT || 3000);
const hostname = process.env.HOST || '0.0.0.0';

Bun.serve({
  port,
  hostname,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);

    // Serve static client assets/files directly when they exist.
    if (pathname !== '/' && !pathname.includes('..')) {
      const filePath = join(clientDir, pathname);
      const file = Bun.file(filePath);
      if (await file.exists()) {
        const headers = new Headers();
        if (pathname.startsWith('/assets/')) {
          headers.set('Cache-Control', 'public, max-age=31536000, immutable');
        } else {
          headers.set('Cache-Control', 'public, max-age=3600');
        }
        return new Response(file, { headers });
      }
    }

    return server.fetch(req, {}, {});
  },
  error(err) {
    console.error(err);
    return new Response('Internal Server Error', { status: 500 });
  },
});

console.log(`phollery listening on http://${hostname}:${port}`);
RUNNER

EXPOSE 3000
CMD ["bun", "run", "./runner.mjs"]