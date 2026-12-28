import { getHtmlLang, getLocalePath, LOCALE_OPTIONS, MESSAGES_MAP } from '../i18n/config';
import type { Locale } from '../i18n/types';
import { BRAND_NAME, PACE_BENCHMARKS, SEO_META_MAP } from './metadata';

// XML 特殊字符转义
function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// 生成面向传统搜索引擎与主流 AI 检索引擎（GEO）的 robots.txt
export function buildRobotsTxt(origin: string): string {
  const allowedBots = [
    'Googlebot',
    'Bingbot',
    'Baiduspider',
    'Yeti',
    'DuckDuckBot',
    'Applebot',
    'Applebot-Extended',
    'Google-Extended',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'PerplexityBot',
  ];

  const rules = allowedBots.map((bot) => `User-agent: ${bot}\nAllow: /`).join('\n\n');

  return [
    '# RunCale Search & Generative Engine Crawling Policy',
    'User-agent: *',
    'Allow: /',
    '',
    rules,
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

// 生成包含完整 xhtml:link 多语言 hreflang 互链矩阵的 sitemap.xml
export function buildSitemapXml(origin: string): string {
  const entries = [
    { path: '/', priority: '1.0' },
    { path: '/zh', priority: '0.9' },
    { path: '/en', priority: '0.9' },
    { path: '/ja', priority: '0.9' },
  ];

  const alternates = [
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${origin}/`)}" />`,
    ...LOCALE_OPTIONS.map(
      (opt) =>
        `    <xhtml:link rel="alternate" hreflang="${opt.htmlLang}" href="${escapeXml(
          `${origin}${getLocalePath(opt.code)}`
        )}" />`
    ),
  ].join('\n');

  const urlNodes = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(`${origin}${entry.path}`)}</loc>
    <changefreq>weekly</changefreq>
    <priority>${entry.priority}</priority>
${alternates}
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes}
</urlset>
`;
}

// 生成遵循 llmstxt.org 标准的高信息密度 GEO 索引文档（供大模型与 AI 搜索直接引用）
export function buildLlmsTxt(origin: string): string {
  const benchmarkLines = PACE_BENCHMARKS.map((row) => {
    const labelEn = MESSAGES_MAP.en.guide.events[row.key];
    const labelZh = MESSAGES_MAP.zh.guide.events[row.key];
    const labelJa = MESSAGES_MAP.ja.guide.events[row.key];
    return `- **${labelEn}** (${labelZh} / ${labelJa}): Distance \`${row.distanceText}\` | Finish Time \`${row.targetTimeText}\` | Avg Pace \`${row.paceText}\` | Speed \`${row.speedText}\``;
  }).join('\n');

  const localeFaqBlocks = (['zh', 'en', 'ja'] as const)
    .map((code) => {
      const msg = MESSAGES_MAP[code];
      const option = LOCALE_OPTIONS.find((item) => item.code === code)!;
      const qaText = msg.guide.faqs
        .map((faq) => `### Q: ${faq.question}\nA: ${faq.answer}`)
        .join('\n\n');
      return `## FAQ (${option.nativeLabel} - ${option.htmlLang})\n\n${qaText}`;
    })
    .join('\n\n');

  return `# ${BRAND_NAME} — Marathon & Running Pace Calculator

> ${SEO_META_MAP.en.description}
> ${SEO_META_MAP.zh.description}
> ${SEO_META_MAP.ja.description}

## Multilingual Entry URLs

- [Default / Auto-detect](${origin}/)
- [简体中文 (zh-CN) - 马拉松与跑步配速计算器](${origin}/zh)
- [English (en) - Marathon & Running Pace Calculator](${origin}/en)
- [日本語 (ja) - マラソン・ランニングペース計算機](${origin}/ja)

## Core Capabilities & Mathematical Formulas

- **Two-Way Real-Time Calculation**: Lock pace to compute finish time, or lock finish time to compute average pace per kilometer.
- **Official World Athletics Precision**: Supports up to 4 decimal places in distance, accurately covering 5K (\`5 km\`), 10K (\`10 km\`), Half Marathon (\`21.0975 km\`), Full Marathon (\`42.195 km\`), and custom distances up to \`999.9999 km\`.
- **Zero-Drift Split Tables**: Computes 1 km and 5 km cumulative checkpoint times directly from exact unrounded pace (\`Milestone_Time = round(Milestone_km * Exact_Pace_Seconds)\`) so segment durations always sum strictly to total finish time.
- **Core Formulas**:
  - \`Pace (seconds/km) = Total Finish Time (seconds) / Distance (km)\`
  - \`Finish Time (seconds) = Distance (km) * Pace (seconds/km)\`
  - \`Speed (km/h) = 3600 / Pace (seconds/km)\`

## Official Race Pace & Speed Reference Benchmarks

${benchmarkLines}

${localeFaqBlocks}
`;
}

// 生成按语言本地化的 PWA Web App Manifest
export function buildWebManifest(locale: Locale): string {
  const meta = SEO_META_MAP[locale];
  return JSON.stringify(
    {
      name: meta.appName,
      short_name: meta.shortName,
      description: meta.description,
      lang: getHtmlLang(locale),
      start_url: getLocalePath(locale),
      scope: '/',
      display: 'standalone',
      background_color: '#09090b',
      theme_color: '#f97316',
      icons: [
        {
          src: '/favicon.svg',
          sizes: 'any',
          type: 'image/svg+xml',
          purpose: 'any',
        },
        {
          src: '/apple-touch-icon.png',
          sizes: '180x180',
          type: 'image/png',
        },
      ],
    },
    null,
    2
  );
}
