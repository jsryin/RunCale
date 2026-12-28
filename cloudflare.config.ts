import { defineConfig } from 'cf/config';

// Cloudflare Workers 静态单页应用（SPA）最新类型化配置
export default defineConfig({
  worker: {
    name: 'runcale',
    compatibilityDate: '2026-12-01',
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
});
