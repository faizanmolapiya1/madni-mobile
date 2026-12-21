import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

const KNOWN_EXACT_ROUTES = new Set([
  '/',
  '/products',
  '/brands',
  '/about',
  '/contact',
  '/wishlist',
  '/cart',
  '/checkout',
  '/privacy-policy',
  '/terms',
]);

const KNOWN_BRAND_SLUGS = new Set([
  'apple',
  'samsung',
  'vivo',
  'oppo',
  'realme',
  'redmi',
  'oneplus',
  'motorola',
]);

function loadProductSlugs(): Set<string> {
  try {
    const src = fs.readFileSync(path.resolve(ROOT_DIR, 'src/data/products.ts'), 'utf8');
    const matches = [...src.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
    return new Set(matches);
  } catch {
    return new Set();
  }
}

function isKnownAppRoute(urlPath: string, productSlugs: Set<string>): boolean {
  const clean = urlPath.split('?')[0].replace(/\/+$/, '') || '/';
  if (KNOWN_EXACT_ROUTES.has(clean)) return true;

  if (clean.startsWith('/brand/')) {
    const slug = clean.slice('/brand/'.length).toLowerCase();
    return KNOWN_BRAND_SLUGS.has(slug);
  }

  if (clean.startsWith('/product/')) {
    const slug = clean.slice('/product/'.length);
    return productSlugs.has(slug);
  }

  return false;
}

function isStaticOrViteAsset(urlPath: string): boolean {
  const clean = urlPath.split('?')[0];
  return (
    clean.startsWith('/assets/') ||
    clean.startsWith('/images/') ||
    clean.startsWith('/@') ||
    clean.startsWith('/src/') ||
    clean.startsWith('/node_modules/') ||
    /\.[a-zA-Z0-9]+$/.test(clean)
  );
}

function http404MiddlewarePlugin(): Plugin {
  const productSlugs = loadProductSlugs();

  const attachNotFoundHandler = (
    middlewares: { use: (fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void) => void },
    htmlPath: string
  ) => {
    middlewares.use((req, res, next) => {
      const method = req.method || 'GET';
      const url = req.url || '/';
      if (
        method === 'GET' &&
        !isStaticOrViteAsset(url) &&
        !isKnownAppRoute(url, productSlugs) &&
        fs.existsSync(htmlPath)
      ) {
        const html = fs.readFileSync(htmlPath, 'utf8');
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
        return;
      }
      next();
    });
  };

  return {
    name: 'madni-http-404-status',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const method = req.method || 'GET';
        const url = req.url || '/';
        const rawHtmlPath = path.resolve(ROOT_DIR, 'index.html');
        if (
          method === 'GET' &&
          !isStaticOrViteAsset(url) &&
          !isKnownAppRoute(url, productSlugs) &&
          fs.existsSync(rawHtmlPath)
        ) {
          const rawHtml = fs.readFileSync(rawHtmlPath, 'utf8');
          const transformed = await server.transformIndexHtml(url, rawHtml);
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(transformed);
          return;
        }
        next();
      });
    },
    configurePreviewServer(server) {
      attachNotFoundHandler(server.middlewares, path.resolve(ROOT_DIR, 'dist/index.html'));
    },
  };
}

export default defineConfig({
  plugins: [react(), http404MiddlewarePlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
