/// <reference types="vitest/config" />
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { injectPrecache } from './build/precache.ts';

/** A fine build elenca in `sw.js` tutti i file pubblicati, con una versione legata al contenuto. */
function precacheServiceWorker(): Plugin {
  let outDir = '';
  return {
    name: 'precache-service-worker',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const worker = join(outDir, 'sw.js');
      const source = readFileSync(worker, 'utf8');
      const paths = readdirSync(outDir, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name))
        .filter((path) => path !== worker)
        .sort();

      const hash = createHash('sha256').update(source);
      const urls = paths.map((path) => {
        const url = '/' + relative(outDir, path).split(sep).join('/');
        hash.update(url).update(readFileSync(path));
        // La pagina si salva come `/`: alcuni server reindirizzano `/index.html`.
        return url === '/index.html' ? '/' : url;
      });

      writeFileSync(worker, injectPrecache(source, urls, hash.digest('hex').slice(0, 10)));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), precacheServiceWorker()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
