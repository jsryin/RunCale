import {
  getHtmlLang,
  getLocaleFromPathname,
  getLocalePath,
  isSupportedLocale,
  resolveAcceptLanguage,
} from '../i18n/config';
import type { Locale } from '../i18n/types';
import { renderLocalizedHtml } from '../seo/html';
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  buildWebManifest,
} from '../seo/protocols';

interface AssetFetcher {
  fetch(input: Request | URL | string): Promise<Response>;
}

export interface WorkerEnv {
  ASSETS: AssetFetcher;
}

const ROBOTS_HEADER = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

// 从静态资源绑定中读取构建后的 index.html 模板
async function fetchIndexTemplate(env: WorkerEnv, origin: string): Promise<Response> {
  const rootReq = new Request(`${origin}/`, {
    method: 'GET',
    headers: { Accept: 'text/html' },
  });
  const res = await env.ASSETS.fetch(rootReq);
  if (res.status >= 300 && res.status < 400) {
    const location = res.headers.get('location');
    if (location) {
      return env.ASSETS.fetch(new Request(new URL(location, origin), { method: 'GET' }));
    }
  }
  return res;
}

// Cloudflare Workers 边缘入口：按请求语言与真实域名动态输出 SEO/GEO 协议与多语言 HTML
export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return env.ASSETS.fetch(request);
    }

    const url = new URL(request.url);
    const { origin, pathname } = url;

    // 1. 尾斜杠规范化：将 /zh/、/en/、/ja/ 301 永久重定向到无尾斜杠规范地址，避免重复收录权重分散
    if (pathname.length > 1 && pathname.endsWith('/')) {
      const localeFromSlash = getLocaleFromPathname(pathname);
      if (localeFromSlash) {
        return Response.redirect(`${origin}${getLocalePath(localeFromSlash)}${url.search}`, 301);
      }
    }

    // 2. 搜索引擎与 AI 生成式引擎（GEO）标准协议端点
    if (pathname === '/robots.txt') {
      return new Response(buildRobotsTxt(origin), {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    if (pathname === '/sitemap.xml') {
      return new Response(buildSitemapXml(origin), {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    if (
      pathname === '/llms.txt' ||
      pathname === '/llms-full.txt' ||
      pathname === '/.well-known/llms.txt'
    ) {
      return new Response(buildLlmsTxt(origin), {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          'X-Robots-Tag': 'index, follow',
        },
      });
    }

    if (pathname === '/manifest.webmanifest') {
      const langParam = url.searchParams.get('lang');
      const locale: Locale = isSupportedLocale(langParam)
        ? langParam
        : resolveAcceptLanguage(request.headers.get('accept-language'));
      return new Response(buildWebManifest(locale), {
        status: 200,
        headers: {
          'Content-Type': 'application/manifest+json; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          Vary: 'Accept-Language',
        },
      });
    }

    // 3. 多语言页面路由（/、/zh、/en、/ja）：边缘注入完整本地化元数据、JSON-LD 与语义化正文骨架
    const explicitLocale = getLocaleFromPathname(pathname);
    if (pathname === '/' || explicitLocale !== null) {
      const locale: Locale =
        explicitLocale ?? resolveAcceptLanguage(request.headers.get('accept-language'));
      const canonicalPath = explicitLocale ? getLocalePath(explicitLocale) : '/';

      const assetRes = await fetchIndexTemplate(env, origin);
      const templateHtml = await assetRes.text();
      const localizedHtml = renderLocalizedHtml(templateHtml, locale, origin, canonicalPath);

      const headers = new Headers(assetRes.headers);
      headers.set('Content-Type', 'text/html; charset=utf-8');
      headers.set('Content-Language', getHtmlLang(locale));
      headers.set('X-Robots-Tag', ROBOTS_HEADER);
      // 根路径按请求语言头自适应返回社交与首屏元信息，声明 Vary 保证 CDN 缓存正确区分
      if (!explicitLocale) {
        headers.set('Vary', 'Accept-Language');
      }

      return new Response(request.method === 'HEAD' ? null : localizedHtml, {
        status: 200,
        headers,
      });
    }

    return env.ASSETS.fetch(request);
  },
};
