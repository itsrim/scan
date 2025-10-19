import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 4200,
    host: true
  },
  build: {
    outDir: 'dist'
  },
  optimizeDeps: {
    include: ['@angular/core', '@angular/common', '@angular/platform-browser']
  }
});
