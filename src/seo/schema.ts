import { getHtmlLang, LOCALE_OPTIONS, MESSAGES_MAP } from '../i18n/config';
import type { Locale } from '../i18n/types';
import { BRAND_NAME, OG_IMAGE_PATH, SEO_META_MAP } from './metadata';

// 构建 Schema.org JSON-LD 知识图谱（WebSite + WebApplication + FAQPage）
export function buildStructuredData(
  locale: Locale,
  origin: string,
  canonicalPath: string
): Record<string, unknown> {
  const meta = SEO_META_MAP[locale];
  const messages = MESSAGES_MAP[locale];
  const htmlLang = getHtmlLang(locale);
  const canonicalUrl = `${origin}${canonicalPath}`;
  const imageUrl = `${origin}${OG_IMAGE_PATH}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: BRAND_NAME,
        alternateName: meta.appName,
        url: `${origin}/`,
        inLanguage: LOCALE_OPTIONS.map((item) => item.htmlLang),
      },
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#app`,
        name: meta.appName,
        url: canonicalUrl,
        description: meta.description,
        inLanguage: htmlLang,
        isPartOf: { '@id': `${origin}/#website` },
        applicationCategory: 'HealthApplication',
        applicationSubCategory: 'SportsApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires HTML5 compatible browser',
        isAccessibleForFree: true,
        image: imageUrl,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: meta.featureList,
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        url: canonicalUrl,
        inLanguage: htmlLang,
        isPartOf: { '@id': `${origin}/#website` },
        mainEntity: messages.guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

// 安全序列化 JSON-LD，防止闭合脚本标签注入
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
