import { defineConfig } from 'vite';

export default defineConfig({
  // Project root directory (default is process.cwd())
  root: '.',
  // Base public path when served in development or production (default is '/')
  base: '/',
  build: {
    // Output directory for production build (default is 'dist')
    outDir: 'dist',
  },
});
