import { en } from './locales/en';
import { ja } from './locales/ja';
import { zh } from './locales/zh';
import type { Locale, LocaleOption, Messages } from './types';

// 用户手动选择语言的本地持久化存储键名
export const LOCALE_STORAGE_KEY = 'runcale-locale';

// 默认兜底语言：简体中文
export const DEFAULT_LOCALE: Locale = 'zh';

// 支持的语言选项列表
export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { code: 'zh', shortLabel: '中文', nativeLabel: '简体中文', htmlLang: 'zh-CN' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', htmlLang: 'en' },
  { code: 'ja', shortLabel: '日本語', nativeLabel: '日本語', htmlLang: 'ja' },
];

// 语言字典映射表
export const MESSAGES_MAP: Record<Locale, Messages> = {
  zh,
  en,
  ja,
};

// 校验字符串是否为受支持的语言标识
export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return value === 'zh' || value === 'en' || value === 'ja';
}

// 获取指定语言的规范化独立路径（用于多语言 SEO 路由与 hreflang 互链）
export function getLocalePath(locale: Locale): string {
  return `/${locale}`;
}

// 从 URL pathname 中提取显式语言标识（如 /zh、/en、/ja，兼容尾斜杠）
export function getLocaleFromPathname(pathname: string): Locale | null {
  const trimmed = pathname.replace(/\/+$/, '');
  if (trimmed === '/zh') return 'zh';
  if (trimmed === '/en') return 'en';
  if (trimmed === '/ja') return 'ja';
  return null;
}

// 将语言标签（如 zh-CN、en-US、ja-JP）映射为受支持的语言标识
export function matchLanguageTag(tag: string): Locale | null {
  const normalized = tag.trim().toLowerCase();
  if (!normalized) return null;
  if (normalized === 'zh' || normalized.startsWith('zh-') || normalized.startsWith('zh_')) {
    return 'zh';
  }
  if (normalized === 'en' || normalized.startsWith('en-') || normalized.startsWith('en_')) {
    return 'en';
  }
  if (normalized === 'ja' || normalized.startsWith('ja-') || normalized.startsWith('ja_')) {
    return 'ja';
  }
  return null;
}

// 解析 HTTP Accept-Language 请求头（按 q 权重降序匹配，默认回退中文）
export function resolveAcceptLanguage(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;

  const entries = header
    .split(',')
    .map((part, index) => {
      const [rawTag, ...params] = part.trim().split(';');
      let weight = 1;
      for (const param of params) {
        const [k, v] = param.trim().split('=');
        if (k === 'q' && v) {
          const parsed = Number.parseFloat(v);
          if (Number.isFinite(parsed)) weight = parsed;
        }
      }
      return { tag: rawTag, weight, index };
    })
    .sort((a, b) => b.weight - a.weight || a.index - b.index);

  for (const entry of entries) {
    const matched = matchLanguageTag(entry.tag);
    if (matched) return matched;
  }

  return DEFAULT_LOCALE;
}

// 安全读取用户手动保存的语言偏好（兼容隐私模式或受限 WebView）
function readSavedLocale(): Locale | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isSupportedLocale(saved) ? saved : null;
  } catch {
    return null;
  }
}

// 安全持久化用户手动选择的语言偏好
export function saveUserLocale(locale: Locale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // 忽略受限环境下的存储写入异常
  }
}

// 检测浏览器首选语言，获取不到或不匹配时回退为默认中文
function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return DEFAULT_LOCALE;

  const candidates: string[] = [];
  if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
    candidates.push(...navigator.languages);
  }
  if (typeof navigator.language === 'string' && navigator.language) {
    candidates.push(navigator.language);
  }

  for (const tag of candidates) {
    if (typeof tag !== 'string') continue;
    const matched = matchLanguageTag(tag);
    if (matched) return matched;
  }

  return DEFAULT_LOCALE;
}

// 解析初始显示语言：显式语言路径 > 本地存储偏好 > 浏览器首选语言 > 默认中文
export function resolveInitialLocale(): Locale {
  if (typeof window !== 'undefined') {
    const pathLocale = getLocaleFromPathname(window.location.pathname);
    if (pathLocale) return pathLocale;
  }
  return readSavedLocale() ?? detectBrowserLocale();
}

// 获取对应语言的标准 HTML lang 属性值
export function getHtmlLang(locale: Locale): string {
  const found = LOCALE_OPTIONS.find((item) => item.code === locale);
  return found ? found.htmlLang : 'zh-CN';
}
