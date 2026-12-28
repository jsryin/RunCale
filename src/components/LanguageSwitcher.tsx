import { memo, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { getLocalePath, LOCALE_OPTIONS } from '../i18n/config';
import { useI18n } from '../i18n/I18nContext';
import type { Locale } from '../i18n/types';

// 跨平台响应式语言切换器（提供真实 hreflang 链接供搜索引擎抓取，同时保持客户端无刷新切换）
export const LanguageSwitcher = memo(function LanguageSwitcher() {
  const { locale, t, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const currentOption =
    LOCALE_OPTIONS.find((item) => item.code === locale) ?? LOCALE_OPTIONS[0];

  // 仅在菜单展开时监听外部点击与 Escape 关闭，避免常态全局事件开销
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    nextLocale: Locale
  ) => {
    // 保留带修饰键（如 Cmd/Ctrl 新标签页打开）的原生浏览器跳转行为
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      setOpen(false);
      return;
    }

    event.preventDefault();
    setLocale(nextLocale);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={t.header.switchLanguage}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white px-2.5 text-xs font-semibold text-zinc-600 shadow-xs ring-1 ring-zinc-950/5 transition hover:text-zinc-900 active:scale-95 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-white/10 dark:hover:text-zinc-100 sm:px-3"
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
        <span>{currentOption.shortLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.header.switchLanguage}
          className="absolute right-0 top-full z-50 mt-1.5 min-w-34 rounded-2xl bg-white p-1 shadow-lg shadow-zinc-950/10 ring-1 ring-zinc-950/5 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/10"
        >
          {LOCALE_OPTIONS.map((option) => {
            const isSelected = option.code === locale;
            return (
              <a
                key={option.code}
                href={getLocalePath(option.code)}
                hrefLang={option.htmlLang}
                role="option"
                aria-selected={isSelected}
                onClick={(event) => handleLinkClick(event, option.code)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50'
                }`}
              >
                <span>{option.nativeLabel}</span>
                {isSelected && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                )}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
});
