import { useEffect, useState } from 'react';
import { Moon, Sun, Timer } from 'lucide-react';
import { DistancePanel } from './components/DistancePanel';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { PaceTimePanel } from './components/PaceTimePanel';
import { SeoGuideSection } from './components/SeoGuideSection';
import { SplitsTable } from './components/SplitsTable';
import { useRunningCalc } from './hooks/useRunningCalc';
import { useI18n } from './i18n/I18nContext';

// 读取初始深浅色主题偏好
function getInitialDark(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = window.localStorage.getItem('runcale-theme');
  if (saved === 'dark') return true;
  if (saved === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const { t } = useI18n();
  const calc = useRunningCalc();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    window.localStorage.setItem('runcale-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto max-w-5xl px-4 pt-4 pb-10 sm:px-6 sm:pt-7 lg:px-8">
        {/* 极简顶栏：品牌标识、语言切换与深浅色主题切换 */}
        <header className="mb-5 flex items-center justify-between sm:mb-7">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/25">
              <Timer className="h-5 w-5" />
            </div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-lg font-bold tracking-tight">RunCale</h1>
              <span className="hidden text-xs font-medium text-zinc-400 sm:inline dark:text-zinc-500">
                {t.header.tagline}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />

            <button
              type="button"
              aria-label={t.header.toggleTheme}
              onClick={() => setIsDark((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-zinc-600 shadow-xs ring-1 ring-zinc-950/5 transition hover:text-zinc-900 active:scale-95 dark:bg-zinc-900 dark:text-zinc-400 dark:ring-white/10 dark:hover:text-zinc-100"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* 主体响应式布局：手机端上下流式，电脑端左控右表 */}
        <main className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
          <section className="space-y-3.5 lg:sticky lg:top-6 lg:col-span-5">
            <DistancePanel
              distanceInput={calc.distanceInput}
              distanceKm={calc.distanceKm}
              onDistanceChange={calc.handleDistanceChange}
              onSelectPreset={calc.handleSelectPreset}
            />

            <PaceTimePanel
              pace={calc.pace}
              time={calc.time}
              driver={calc.driver}
              speedKmh={calc.speedKmh}
              onPaceChange={calc.handlePaceChange}
              onPaceBlur={calc.handlePaceBlur}
              onAdjustPace={calc.handleAdjustPace}
              onTimeChange={calc.handleTimeChange}
              onTimeBlur={calc.handleTimeBlur}
              onAdjustTime={calc.handleAdjustTime}
              onSwitchDriver={calc.handleSwitchDriver}
            />
          </section>

          <section className="lg:col-span-7">
            <SplitsTable
              splits={calc.splits}
              distanceKm={calc.distanceKm}
              activeStep={calc.activeStep}
              onChangeStep={calc.setCustomStep}
            />
          </section>
        </main>

        {/* 语义化标准赛事配速参考表、常见问题（SEO & GEO）与多语言导航页脚 */}
        <SeoGuideSection />
      </div>
    </div>
  );
}
