import { build } from 'vite';
import { fileURLToPath } from 'node:url';

// GitHub Pages serves the repository root. Keep all source and unrelated files intact.
await build({
  root: fileURLToPath(new URL('./', import.meta.url)),
  base: './',
  build: {
    outDir: fileURLToPath(new URL('../', import.meta.url)),
    assetsDir: 'pages-assets',
    copyPublicDir: false,
    emptyOutDir: false
  }
});
