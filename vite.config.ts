import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const GAME_CATALOG_DIR = path.resolve(__dirname, 'game-catalog');

const MIME_BY_EXT: Record<string, string> = {
  '.html': 'text/html',
  '.htm': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
};

/**
 * Plugin de desenvolvimento: serve o diretório game-catalog/ em /game-catalog/.
 * Em produção, os jogos são servidos em origem separada (ex: Cloudflare Pages
 * projeto distinto / CDN) e configurados via VITE_GAMES_ORIGIN.
 */
function serveGameCatalog(): Plugin {
  return {
    name: 'serve-game-catalog',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url as string;
        if (!url.startsWith('/game-catalog/')) {
          return next();
        }

        const relPath = url.slice('/game-catalog/'.length);
        // evita travessia de diretório
        const safePath = path.normalize(relPath).replace(/^(\.\.(\/|$))+/, '');
        const filePath = path.join(GAME_CATALOG_DIR, safePath);

        try {
          if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/plain');
            res.end('not found');
            return;
          }

          const ext = path.extname(filePath).toLowerCase();
          const contentType = MIME_BY_EXT[ext] || 'application/octet-stream';
          const isBinary = /image\/|font\/|application\/(octet-stream|x-font)/.test(contentType);
          res.setHeader('Content-Type', contentType);
          res.setHeader('Cache-Control', 'no-cache');
          if (isBinary) {
            res.end(fs.readFileSync(filePath));
          } else {
            res.end(fs.readFileSync(filePath, 'utf8'));
          }
        } catch {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'text/plain');
          res.end('error');
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), serveGameCatalog()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
