import { memo } from 'react';
import { X } from 'lucide-react';
import { DISTANCE_PRESETS } from '../constants/presets';
import { useI18n } from '../i18n/I18nContext';

interface DistancePanelProps {
  distanceInput: string;
  distanceKm: number;
  onDistanceChange: (value: string) => void;
  onSelectPreset: (km: number) => void;
}

// 距离输入与预设快捷标签面板
export const DistancePanel = memo(function DistancePanel({
  distanceInput,
  distanceKm,
  onDistanceChange,
  onSelectPreset,
}: DistancePanelProps) {
  const { t } = useI18n();

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-zinc-950/5 transition-colors dark:bg-zinc-900 dark:ring-white/10 sm:p-6">
      {/* 距离数字输入区 */}
      <div className="relative flex items-baseline justify-between gap-3 rounded-2xl bg-zinc-100/80 px-4 py-3.5 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-orange-500 dark:bg-zinc-800/70 dark:focus-within:bg-zinc-900">
        <span className="shrink-0 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {t.distance.label}
        </span>

        <div className="flex flex-1 items-baseline justify-end gap-2">
          <input
            type="text"
            inputMode="decimal"
            aria-label={t.distance.inputAria}
            placeholder="0"
            value={distanceInput}
            onChange={(e) => onDistanceChange(e.target.value)}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full min-w-0 bg-transparent text-right text-3xl font-bold tracking-tight text-zinc-900 outline-none placeholder:text-zinc-300 dark:text-zinc-50 dark:placeholder:text-zinc-600 sm:text-4xl"
          />
          <span className="shrink-0 text-base font-semibold text-zinc-400 dark:text-zinc-500">
            km
          </span>
        </div>

        {distanceInput && (
          <button
            type="button"
            aria-label={t.distance.clearAria}
            onClick={() => onDistanceChange('')}
            className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-200/80 text-zinc-500 transition hover:bg-zinc-300 hover:text-zinc-700 dark:bg-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-600 dark:hover:text-zinc-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* 快捷距离预设标签：5 公里、10 公里、半马、全马 */}
      <div className="mt-3.5 grid grid-cols-4 gap-2">
        {DISTANCE_PRESETS.map((preset) => {
          const isActive = Math.abs(distanceKm - preset.value) < 0.0001;
          return (
            <button
              key={preset.key}
              type="button"
              onClick={() => onSelectPreset(preset.value)}
              className={`h-10 rounded-xl text-sm font-semibold transition-all active:scale-[0.97] ${
                isActive
                  ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/25'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700/80 dark:hover:text-white'
              }`}
            >
              {t.distance.presets[preset.key]}
            </button>
          );
        })}
      </div>
    </div>
  );
});
