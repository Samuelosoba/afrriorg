import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // The SSR build is only used by scripts/prerender.mjs; it needs no public/ copy.
  build: isSsrBuild ? { copyPublicDir: false } : {},
  server: { proxy: { '/api': { target: 'http://127.0.0.1:4000', changeOrigin: false } } },
}));
