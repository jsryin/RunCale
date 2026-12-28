import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  getHtmlLang,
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

// 多语言上下文提供者：管理语言状态、手动切换持久化及 HTML lang 同步
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const initial = resolveInitialLocale();
    if (typeof document !== 'undefined') {
      document.documentElement.lang = getHtmlLang(initial);
    }
    return initial;
  });

  // 用户手动切换语言时更新状态并写入本地存储，刷新页面保持不变
  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    saveUserLocale(nextLocale);
  }, []);

  // 同步更新文档根节点的 lang 属性，优化多平台浏览器字体渲染与无障碍识别
  useEffect(() => {
    document.documentElement.lang = getHtmlLang(locale);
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
