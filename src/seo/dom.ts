import { getHtmlLang, getLocaleFromPathname, getLocalePath } from '../i18n/config';
import type { Locale } from '../i18n/types';
import { getAlternateOgLocales, SEO_META_MAP } from './metadata';
import { buildStructuredData } from './schema';

// 更新或创建指定的 meta 标签
function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  if (el.getAttribute('content') !== content) {
    el.setAttribute('content', content);
  }
}

// 更新或创建指定的 link 标签
function upsertLink(selector: string, attrs: Record<string, string>): void {
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  for (const [key, val] of Object.entries(attrs)) {
    if (el.getAttribute(key) !== val) {
      el.setAttribute(key, val);
    }
  }
}

// 客户端实时同步文档语言、SEO 标签、Open Graph 与 JSON-LD 结构化数据
export function applyDocumentSeo(locale: Locale): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const meta = SEO_META_MAP[locale];
  const htmlLang = getHtmlLang(locale);
  const origin = window.location.origin;
  const pathLocale = getLocaleFromPathname(window.location.pathname);
  const canonicalPath = pathLocale ? getLocalePath(pathLocale) : '/';
  const canonicalUrl = `${origin}${canonicalPath}`;

  document.documentElement.lang = htmlLang;
  if (document.title !== meta.title) {
    document.title = meta.title;
  }

  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'keywords', meta.keywords);

  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
  upsertLink('link[rel="manifest"]', {
    rel: 'manifest',
    href: `/manifest.webmanifest?lang=${locale}`,
  });

  // 同步 Open Graph 与 Twitter 卡片元信息
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:locale', meta.ogLocale);
  upsertMeta('property', 'og:image:alt', meta.ogImageAlt);

  // 更新 og:locale:alternate 备选列表
  const existingAlternates = document.head.querySelectorAll('meta[property="og:locale:alternate"]');
  const targetAlternates = getAlternateOgLocales(locale);
  existingAlternates.forEach((node, idx) => {
    if (idx < targetAlternates.length) {
      node.setAttribute('content', targetAlternates[idx]);
    } else {
      node.remove();
    }
  });
  for (let i = existingAlternates.length; i < targetAlternates.length; i++) {
    const el = document.createElement('meta');
    el.setAttribute('property', 'og:locale:alternate');
    el.setAttribute('content', targetAlternates[i]);
    document.head.appendChild(el);
  }

  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image:alt', meta.ogImageAlt);

  // 同步更新页面内的 JSON-LD 结构化数据节点
  let jsonLdScript = document.getElementById('runcale-jsonld') as HTMLScriptElement | null;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'runcale-jsonld';
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }
  jsonLdScript.textContent = JSON.stringify(buildStructuredData(locale, origin, canonicalPath));
}
