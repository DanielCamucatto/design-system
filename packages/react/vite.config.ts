import { basename } from 'node:path';
import { defineConfig } from 'vite';

/**
 * Library build: one ES module, one CSS file and the type declarations (from tsc, see the
 * build script). React and the tokens are peer/external, so apps get one copy of each.
 */
export default defineConfig({
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'styles' },
    target: 'es2022',
    sourcemap: true,
    emptyOutDir: true,
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@danielcamucatto\/tokens/],
      // Every component uses hooks or events: mark the bundle as client code for React Server Components.
      output: { banner: "'use client';" },
    },
  },
  css: {
    // Readable, stable class names in the published CSS: ds-<Component>-<class>.
    modules: {
      generateScopedName: (local, file) => `ds-${basename(file).replace(/\.module\.css(\?.*)?$/, '')}-${local}`,
    },
  },
});
