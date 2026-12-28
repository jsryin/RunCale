import { getHtmlLang, getLocalePath, LOCALE_OPTIONS, MESSAGES_MAP } from '../i18n/config';
import type { Locale } from '../i18n/types';
import {
  BRAND_NAME,
  getAlternateOgLocales,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  PACE_BENCHMARKS,
  SEO_META_MAP,
} from './metadata';
import { buildStructuredData, serializeJsonLd } from './schema';

const HEAD_START = '<!-- SEO_HEAD_START -->';
const HEAD_END = '<!-- SEO_HEAD_END -->';
const BODY_MARKER = '<!-- SEO_BODY_FALLBACK -->';

// HTML 属性与文本安全转义
function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 构建当前语言与真实域名对应的完整 <head> SEO / OpenGraph / hreflang / JSON-LD 片段
function buildSeoHeadBlock(locale: Locale, origin: string, canonicalPath: string): string {
  const meta = SEO_META_MAP[locale];
  const canonicalUrl = `${origin}${canonicalPath}`;
  const ogImageUrl = `${origin}${OG_IMAGE_PATH}`;
  const jsonLd = serializeJsonLd(buildStructuredData(locale, origin, canonicalPath));

  const hreflangLinks = [
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(`${origin}/`)}" />`,
    ...LOCALE_OPTIONS.map(
      (opt) =>
        `<link rel="alternate" hreflang="${opt.htmlLang}" href="${escapeHtml(
          `${origin}${getLocalePath(opt.code)}`
        )}" />`
    ),
  ].join('\n    ');

  const alternateOgLocales = getAlternateOgLocales(locale)
    .map((ogLoc) => `<meta property="og:locale:alternate" content="${ogLoc}" />`)
    .join('\n    ');

  return `${HEAD_START}
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <meta name="keywords" content="${escapeHtml(meta.keywords)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    ${hreflangLinks}
    <link rel="manifest" href="/manifest.webmanifest?lang=${locale}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${BRAND_NAME}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:locale" content="${meta.ogLocale}" />
    ${alternateOgLocales}
    <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />
    <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />
    <meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />
    <script id="runcale-jsonld" type="application/ld+json">${jsonLd}</script>
    ${HEAD_END}`;
}

// 构建首屏直出语义化正文（供不执行客户端 JS 的搜索爬虫与 AI 检索引擎直接读取，React 挂载后无缝接管）
function buildSemanticBodyFallback(locale: Locale): string {
  const t = MESSAGES_MAP[locale];
  const meta = SEO_META_MAP[locale];

  const rowsHtml = PACE_BENCHMARKS.map(
    (row) =>
      `<tr><td>${escapeHtml(t.guide.events[row.key])}</td><td>${escapeHtml(
        row.distanceText
      )}</td><td>${escapeHtml(row.targetTimeText)}</td><td>${escapeHtml(
        row.paceText
      )}</td><td>${escapeHtml(row.speedText)}</td></tr>`
  ).join('');

  const faqsHtml = t.guide.faqs
    .map(
      (faq) =>
        `<details open><summary>${escapeHtml(faq.question)}</summary><p>${escapeHtml(
          faq.answer
        )}</p></details>`
    )
    .join('');

  const langNavHtml = LOCALE_OPTIONS.map(
    (opt) =>
      `<a href="${getLocalePath(opt.code)}" hreflang="${opt.htmlLang}">${escapeHtml(
        opt.nativeLabel
      )}</a>`
  ).join(' · ');

  return `<div class="min-h-dvh bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50"><div class="mx-auto max-w-5xl px-4 pt-4 pb-10 sm:px-6 sm:pt-7 lg:px-8"><header class="mb-5 flex items-center justify-between sm:mb-7"><div class="flex items-baseline gap-2"><h1 class="text-lg font-bold tracking-tight">${BRAND_NAME}</h1><span class="text-xs font-medium text-zinc-400 dark:text-zinc-500">${escapeHtml(
    t.header.tagline
  )}</span></div></header><main><p class="text-sm text-zinc-500 dark:text-zinc-400">${escapeHtml(
    meta.description
  )}</p><section class="mt-6"><h2>${escapeHtml(
    t.guide.benchmarksTitle
  )}</h2><table><thead><tr><th>${escapeHtml(t.guide.columns.event)}</th><th>${escapeHtml(
    t.guide.columns.distance
  )}</th><th>${escapeHtml(t.guide.columns.targetTime)}</th><th>${escapeHtml(
    t.guide.columns.pace
  )}</th><th>${escapeHtml(
    t.guide.columns.speed
  )}</th></tr></thead><tbody>${rowsHtml}</tbody></table></section><section class="mt-6"><h2>${escapeHtml(
    t.guide.faqTitle
  )}</h2>${faqsHtml}</section></main><footer class="mt-8 text-xs text-zinc-400"><p>${escapeHtml(
    t.footer.summary
  )}</p><nav aria-label="${escapeHtml(t.footer.languagesLabel)}">${langNavHtml}</nav></footer></div></div>`;
}

// 将构建后的 index.html 模板渲染为指定语言的完整 SSR 级 SEO/GEO HTML 文档
export function renderLocalizedHtml(
  templateHtml: string,
  locale: Locale,
  origin: string,
  canonicalPath: string
): string {
  const htmlLang = getHtmlLang(locale);
  let html = templateHtml.replace(/<html\s+lang="[^"]*"/i, `<html lang="${htmlLang}"`);

  const startIdx = html.indexOf(HEAD_START);
  const endIdx = html.indexOf(HEAD_END);
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    html =
      html.slice(0, startIdx) +
      buildSeoHeadBlock(locale, origin, canonicalPath) +
      html.slice(endIdx + HEAD_END.length);
  }

  if (html.includes(BODY_MARKER)) {
    html = html.replace(BODY_MARKER, buildSemanticBodyFallback(locale));
  }

  return html;
}
