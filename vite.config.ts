import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    minify: true,
    lib: {
      entry: ['src/index.ts'],
      name: 'gitlab-autonext.js',
      formats: ['iife'],
    },
  },
});
