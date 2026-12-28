import { memo, useRef, type KeyboardEvent } from 'react';
import { Lock } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import type { CalcDriver, PaceParts, TimeParts } from '../types/running';

interface PaceTimePanelProps {
  pace: PaceParts;
  time: TimeParts;
  driver: CalcDriver;
  speedKmh: string;
  onPaceChange: (field: keyof PaceParts, value: string) => void;
  onPaceBlur: () => void;
  onAdjustPace: (deltaSeconds: number) => void;
  onTimeChange: (field: keyof TimeParts, value: string) => void;
  onTimeBlur: () => void;
  onAdjustTime: (deltaSeconds: number) => void;
  onSwitchDriver: (driver: CalcDriver) => void;
}

const PACE_STEPS = [
  { label: '-5s', delta: -5 },
  { label: '-1s', delta: -1 },
  { label: '+1s', delta: 1 },
  { label: '+5s', delta: 5 },
];

const TIME_STEPS = [
  { label: '-5m', delta: -300 },
  { label: '-1m', delta: -60 },
  { label: '+1m', delta: 60 },
  { label: '+5m', delta: 300 },
];

// 配速与总耗时双向联动面板
export const PaceTimePanel = memo(function PaceTimePanel({
  pace,
  time,
  driver,
  speedKmh,
  onPaceChange,
  onPaceBlur,
  onAdjustPace,
  onTimeChange,
  onTimeBlur,
  onAdjustTime,
  onSwitchDriver,
}: PaceTimePanelProps) {
  const { t } = useI18n();
  const paceMinRef = useRef<HTMLInputElement>(null);
  const paceSecRef = useRef<HTMLInputElement>(null);
  const timeHourRef = useRef<HTMLInputElement>(null);
  const timeMinRef = useRef<HTMLInputElement>(null);
  const timeSecRef = useRef<HTMLInputElement>(null);

  // 配速键盘快捷交互（方向键微调与分隔符跳格）
  const handlePaceKeyDown = (
    field: keyof PaceParts,
    e: KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      onAdjustPace(field === 'minutes' ? 60 : 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      onAdjustPace(field === 'minutes' ? -60 : -1);
    } else if (
      field === 'minutes' &&
      (e.key === ':' || e.key === "'" || e.key === '.' || e.key === 'Enter')
    ) {
      e.preventDefault();
      paceSecRef.current?.focus();
      paceSecRef.current?.select();
    } else if (
      field === 'seconds' &&
      e.key === 'Backspace' &&
      pace.seconds === ''
    ) {
      paceMinRef.current?.focus();
    }
  };

  // 用时键盘快捷交互（方向键微调与分隔符跳格）
  const handleTimeKeyDown = (
    field: keyof TimeParts,
    e: KeyboardEvent<HTMLInputElement>
  ) => {
    const stepMap = { hours: 3600, minutes: 60, seconds: 1 };
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      onAdjustTime(stepMap[field]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      onAdjustTime(-stepMap[field]);
    } else if (e.key === ':' || e.key === '.' || e.key === 'Enter') {
      e.preventDefault();
      if (field === 'hours') {
        timeMinRef.current?.focus();
        timeMinRef.current?.select();
      } else if (field === 'minutes') {
        timeSecRef.current?.focus();
        timeSecRef.current?.select();
      }
    } else if (e.key === 'Backspace') {
      if (field === 'seconds' && time.seconds === '') {
        timeMinRef.current?.focus();
      } else if (field === 'minutes' && time.minutes === '') {
        timeHourRef.current?.focus();
      }
    }
  };

  const isPaceActive = driver === 'pace';
  const isTimeActive = driver === 'time';

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
      {/* 配速输入卡片 */}
      <div
        className={`rounded-3xl bg-white p-5 shadow-sm ring-1 transition-all dark:bg-zinc-900 sm:p-6 ${
          isPaceActive
            ? 'ring-orange-500/40 dark:ring-orange-500/40'
            : 'ring-zinc-950/5 dark:ring-white/10'
        }`}
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSwitchDriver('pace')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            <span>{t.paceTime.pace}</span>
            {isPaceActive && <Lock className="h-3.5 w-3.5 text-orange-500" />}
          </button>
          <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-500 tabular-nums dark:bg-zinc-800 dark:text-zinc-400">
            {speedKmh} km/h
          </span>
        </div>

        <div className="mt-3 flex items-baseline justify-center gap-1 rounded-2xl bg-zinc-100/80 px-3 py-3.5 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-orange-500 dark:bg-zinc-800/70 dark:focus-within:bg-zinc-900">
          <input
            ref={paceMinRef}
            type="text"
            inputMode="numeric"
            aria-label={t.paceTime.paceMinutesAria}
            placeholder="0"
            value={pace.minutes}
            onChange={(e) => onPaceChange('minutes', e.target.value)}
            onKeyDown={(e) => handlePaceKeyDown('minutes', e)}
            onBlur={onPaceBlur}
            onFocus={(e) => e.currentTarget.select()}
            className="w-16 bg-transparent text-right text-3xl font-bold tracking-tight text-zinc-900 outline-none dark:text-zinc-50 sm:text-4xl"
          />
          <span className="text-2xl font-bold text-orange-500">&apos;</span>
          <input
            ref={paceSecRef}
            type="text"
            inputMode="numeric"
            aria-label={t.paceTime.paceSecondsAria}
            placeholder="00"
            value={pace.seconds}
            onChange={(e) => onPaceChange('seconds', e.target.value)}
            onKeyDown={(e) => handlePaceKeyDown('seconds', e)}
            onBlur={onPaceBlur}
            onFocus={(e) => e.currentTarget.select()}
            className="w-14 bg-transparent text-center text-3xl font-bold tracking-tight text-zinc-900 outline-none dark:text-zinc-50 sm:text-4xl"
          />
          <span className="text-2xl font-bold text-orange-500">&quot;</span>
          <span className="ml-1 text-sm font-semibold text-zinc-400 dark:text-zinc-500">
            /km
          </span>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {PACE_STEPS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onAdjustPace(item.delta)}
              className="h-9 rounded-xl bg-zinc-100 text-xs font-semibold text-zinc-600 tabular-nums transition hover:bg-zinc-200/80 hover:text-zinc-900 active:scale-[0.97] dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700/80 dark:hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 总用时输入卡片 */}
      <div
        className={`rounded-3xl bg-white p-5 shadow-sm ring-1 transition-all dark:bg-zinc-900 sm:p-6 ${
          isTimeActive
            ? 'ring-orange-500/40 dark:ring-orange-500/40'
            : 'ring-zinc-950/5 dark:ring-white/10'
        }`}
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSwitchDriver('time')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            <span>{t.paceTime.time}</span>
            {isTimeActive && <Lock className="h-3.5 w-3.5 text-orange-500" />}
          </button>
          <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
            {t.paceTime.timeFormatHint}
          </span>
        </div>

        <div className="mt-3 flex items-baseline justify-center gap-1 rounded-2xl bg-zinc-100/80 px-3 py-3.5 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-orange-500 dark:bg-zinc-800/70 dark:focus-within:bg-zinc-900">
          <input
            ref={timeHourRef}
            type="text"
            inputMode="numeric"
            aria-label={t.paceTime.timeHoursAria}
            placeholder="00"
            value={time.hours}
            onChange={(e) => {
              const val = e.target.value;
              onTimeChange('hours', val);
              if (val.length === 2 && /^\d{2}$/.test(val)) {
                timeMinRef.current?.focus();
                timeMinRef.current?.select();
              }
            }}
            onKeyDown={(e) => handleTimeKeyDown('hours', e)}
            onBlur={onTimeBlur}
            onFocus={(e) => e.currentTarget.select()}
            className="w-14 bg-transparent text-center text-3xl font-bold tracking-tight text-zinc-900 outline-none dark:text-zinc-50 sm:text-4xl"
          />
          <span className="text-2xl font-bold text-orange-500">:</span>
          <input
            ref={timeMinRef}
            type="text"
            inputMode="numeric"
            aria-label={t.paceTime.timeMinutesAria}
            placeholder="00"
            value={time.minutes}
            onChange={(e) => {
              const val = e.target.value;
              onTimeChange('minutes', val);
              if (val.length === 2 && /^\d{2}$/.test(val)) {
                timeSecRef.current?.focus();
                timeSecRef.current?.select();
              }
            }}
            onKeyDown={(e) => handleTimeKeyDown('minutes', e)}
            onBlur={onTimeBlur}
            onFocus={(e) => e.currentTarget.select()}
            className="w-14 bg-transparent text-center text-3xl font-bold tracking-tight text-zinc-900 outline-none dark:text-zinc-50 sm:text-4xl"
          />
          <span className="text-2xl font-bold text-orange-500">:</span>
          <input
            ref={timeSecRef}
            type="text"
            inputMode="numeric"
            aria-label={t.paceTime.timeSecondsAria}
            placeholder="00"
            value={time.seconds}
            onChange={(e) => onTimeChange('seconds', e.target.value)}
            onKeyDown={(e) => handleTimeKeyDown('seconds', e)}
            onBlur={onTimeBlur}
            onFocus={(e) => e.currentTarget.select()}
            className="w-14 bg-transparent text-center text-3xl font-bold tracking-tight text-zinc-900 outline-none dark:text-zinc-50 sm:text-4xl"
          />
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {TIME_STEPS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onAdjustTime(item.delta)}
              className="h-9 rounded-xl bg-zinc-100 text-xs font-semibold text-zinc-600 tabular-nums transition hover:bg-zinc-200/80 hover:text-zinc-900 active:scale-[0.97] dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700/80 dark:hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});
