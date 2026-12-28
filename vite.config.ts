import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { cloudflare } from '@cloudflare/vite-plugin';

// Vite 与 Cloudflare Workers 静态资源集成配置
export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare({ types: { generate: false } })],
});
