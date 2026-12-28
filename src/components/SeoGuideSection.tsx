import { memo, type MouseEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { getLocalePath, LOCALE_OPTIONS } from '../i18n/config';
import { useI18n } from '../i18n/I18nContext';
import type { Locale } from '../i18n/types';
import { PACE_BENCHMARKS } from '../seo/metadata';

// 语义化赛事配速参考表、常见问题解答（GEO / SEO 同源可见区块）与多语言页脚
export const SeoGuideSection = memo(function SeoGuideSection() {
  const { locale, t, setLocale } = useI18n();

  const handleLocaleLink = (
    event: MouseEvent<HTMLAnchorElement>,
    targetLocale: Locale
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    setLocale(targetLocale);
  };

  return (
    <>
      <section
        aria-labelledby="runcale-guide-heading"
        className="mt-8 grid grid-cols-1 items-start gap-4 lg:mt-10 lg:grid-cols-12 lg:gap-6"
      >
        {/* 标准赛事目标完赛配速与时速对照表 */}
        <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-zinc-950/5 transition-colors dark:bg-zinc-900 dark:ring-white/10 lg:col-span-7">
          <div className="border-b border-zinc-100 px-5 py-4 dark:border-zinc-800/80 sm:px-6">
            <h2
              id="runcale-guide-heading"
              className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {t.guide.benchmarksTitle}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {t.guide.benchmarksSubtitle}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left tabular-nums">
              <thead>
                <tr className="whitespace-nowrap border-b border-zinc-100 bg-zinc-50/70 text-xs font-medium text-zinc-400 dark:border-zinc-800/80 dark:bg-zinc-800/30 dark:text-zinc-500">
                  <th className="py-2.5 pl-5 pr-2 font-medium sm:pl-6">
                    {t.guide.columns.event}
                  </th>
                  <th className="px-2 py-2.5 text-right font-medium">
                    {t.guide.columns.distance}
                  </th>
                  <th className="px-2 py-2.5 text-right font-medium">
                    {t.guide.columns.targetTime}
                  </th>
                  <th className="px-2 py-2.5 text-right font-medium">
                    {t.guide.columns.pace}
                  </th>
                  <th className="py-2.5 pl-2 pr-5 text-right font-medium sm:pr-6">
                    {t.guide.columns.speed}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-xs sm:text-sm dark:divide-zinc-800/60">
                {PACE_BENCHMARKS.map((row) => (
                  <tr
                    key={row.key}
                    className="transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
                  >
                    <td className="whitespace-nowrap py-3 pl-5 pr-2 font-medium text-zinc-800 dark:text-zinc-200 sm:pl-6">
                      {t.guide.events[row.key]}
                    </td>
                    <td className="whitespace-nowrap px-2 py-3 text-right text-zinc-500 dark:text-zinc-400">
                      {row.distanceText}
                    </td>
                    <td className="whitespace-nowrap px-2 py-3 text-right font-medium text-zinc-700 dark:text-zinc-300">
                      {row.targetTimeText}
                    </td>
                    <td className="whitespace-nowrap px-2 py-3 text-right font-semibold text-orange-600 dark:text-orange-400">
                      {row.paceText}
                    </td>
                    <td className="whitespace-nowrap py-3 pl-2 pr-5 text-right text-zinc-500 dark:text-zinc-400 sm:pr-6">
                      {row.speedText}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* 配速计算公式与高频问答（与 JSON-LD FAQPage 数据严格一致） */}
        <article className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-zinc-950/5 transition-colors dark:bg-zinc-900 dark:ring-white/10 sm:p-6 lg:col-span-5">
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {t.guide.faqTitle}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {t.guide.faqSubtitle}
            </p>
          </div>

          <div className="mt-3.5 divide-y divide-zinc-100 dark:divide-zinc-800/70">
            {t.guide.faqs.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="group py-3 first:pt-1 last:pb-0"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-xs font-semibold leading-relaxed text-zinc-800 transition hover:text-orange-600 dark:text-zinc-200 dark:hover:text-orange-400 sm:text-[13px] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-150 group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </article>
      </section>

      {/* 语义化页脚与多语言爬虫可发现直达互链 */}
      <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-zinc-200/70 pt-6 text-xs text-zinc-400 sm:flex-row dark:border-zinc-800/70 dark:text-zinc-500">
        <p className="text-center sm:text-left">{t.footer.summary}</p>
        <nav
          aria-label={t.footer.languagesLabel}
          className="flex items-center gap-3 font-medium"
        >
          {LOCALE_OPTIONS.map((option) => {
            const active = option.code === locale;
            return (
              <a
                key={option.code}
                href={getLocalePath(option.code)}
                hrefLang={option.htmlLang}
                aria-current={active ? 'page' : undefined}
                onClick={(event) => handleLocaleLink(event, option.code)}
                className={`transition ${
                  active
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                {option.nativeLabel}
              </a>
            );
          })}
        </nav>
      </footer>
    </>
  );
});
