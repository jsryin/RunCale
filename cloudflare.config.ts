import { bindings, defineConfig } from 'cf/config';

// Cloudflare Workers 边缘 SEO/GEO 渲染与静态单页应用（SPA）资源集成配置
export default defineConfig({
  worker: {
    name: 'runcale',
    compatibilityDate: '2026-12-01',
    entrypoint: './src/worker/index.ts',
    assets: {
      notFoundHandling: 'single-page-application',
      // 仅对多语言入口页面与 SEO/GEO 协议路径执行边缘 Worker，其余静态文件由 CDN 零开销直出
      runWorkerFirst: [
        '/',
        '/zh',
        '/zh/',
        '/en',
        '/en/',
        '/ja',
        '/ja/',
        '/robots.txt',
        '/sitemap.xml',
        '/llms.txt',
        '/llms-full.txt',
        '/.well-known/llms.txt',
        '/manifest.webmanifest',
      ],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
