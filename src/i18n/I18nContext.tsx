import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { applyDocumentSeo } from '../seo/dom';
import {
  getHtmlLang,
  getLocalePath,
  MESSAGES_MAP,
  resolveInitialLocale,
  saveUserLocale,
} from './config';
import type { Locale, Messages } from './types';

interface I18nContextValue {
  locale: Locale;
  t: Messages;
  setLocale: (nextLocale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

// 多语言上下文提供者：管理语言状态、URL 路径同步、持久化存储及文档 SEO 元信息更新
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const initial = resolveInitialLocale();
    if (typeof document !== 'undefined') {
      document.documentElement.lang = getHtmlLang(initial);
    }
    return initial;
  });

  // 用户手动切换语言时：更新状态、持久化存储并无刷新同步多语言规范化 URL（/zh、/en、/ja）
  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    saveUserLocale(nextLocale);

    if (typeof window !== 'undefined') {
      const targetPath = getLocalePath(nextLocale);
      if (window.location.pathname !== targetPath) {
        const nextUrl = `${targetPath}${window.location.search}${window.location.hash}`;
        window.history.pushState(null, '', nextUrl);
      }
    }
  }, []);

  // 监听浏览器前进/后退导航，保持 URL 语言路径与界面状态严格同步
  useEffect(() => {
    const handlePopState = () => {
      setLocaleState(resolveInitialLocale());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // 语言变更时实时同步文档 lang 属性、SEO 元标签与 JSON-LD 结构化数据
  useEffect(() => {
    applyDocumentSeo(locale);
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: MESSAGES_MAP[locale],
      setLocale,
    }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// 获取当前语言状态、翻译字典与语言切换方法
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n 必须在 I18nProvider 内部使用');
  }
  return context;
}
