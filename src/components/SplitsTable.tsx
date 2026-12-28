import { memo } from 'react';
import { Flag } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import type { SplitItem } from '../types/running';
import { formatKm } from '../utils/calculator';

interface SplitsTableProps {
  splits: SplitItem[];
  distanceKm: number;
  activeStep: 1 | 5;
  onChangeStep: (step: 1 | 5) => void;
}

// 分段配速、距离用时与累计用时表格组件
export const SplitsTable = memo(function SplitsTable({
  splits,
  distanceKm,
  activeStep,
  onChangeStep,
}: SplitsTableProps) {
  const { t } = useI18n();
  const canToggleStep = distanceKm > 1;

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-zinc-950/5 transition-colors dark:bg-zinc-900 dark:ring-white/10">
      {/* 极简分段控制条：仅展示总里程胶囊与 1km / 5km 步长切换 */}
      <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-3.5 dark:border-zinc-800/80 sm:px-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-700 tabular-nums dark:text-zinc-200">
          <span className="inline-block h-2 w-2 rounded-full bg-orange-500" />
          <span>{distanceKm > 0 ? `${formatKm(distanceKm)} km` : '0 km'}</span>
        </div>

        {canToggleStep && (
          <div className="inline-flex rounded-xl bg-zinc-100 p-0.5 dark:bg-zinc-800">
            {([1, 5] as const).map((step) => {
              if (step === 5 && distanceKm < 5) return null;
              const selected = activeStep === step;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => onChangeStep(step)}
                  className={`rounded-[10px] px-3 py-1 text-xs font-semibold tabular-nums transition ${
                    selected
                      ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {step} km
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 分段数据列表 */}
      {splits.length === 0 ? (
        <div className="flex h-48 items-center justify-center text-sm text-zinc-400 dark:text-zinc-500">
          --
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left tabular-nums">
            <thead>
              <tr className="whitespace-nowrap border-b border-zinc-100 bg-zinc-50/70 text-xs font-medium text-zinc-400 dark:border-zinc-800/80 dark:bg-zinc-800/30 dark:text-zinc-500">
                <th className="py-3 pl-5 pr-2 font-medium sm:pl-6">{t.splits.milestone}</th>
                <th className="px-2 py-3 text-right font-medium">{t.splits.pace}</th>
                <th className="px-2 py-3 text-right font-medium">{t.splits.segmentTime}</th>
                <th className="py-3 pl-2 pr-5 text-right font-medium sm:pr-6">
                  {t.splits.cumulativeTime}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm dark:divide-zinc-800/60">
              {splits.map((row) => {
                const isPartialSegment = Math.abs(row.segmentKm - activeStep) > 0.0001;
                return (
                  <tr
                    key={row.milestoneKm}
                    className={`transition-colors ${
                      row.isFinal
                        ? 'bg-orange-500/[0.06] font-semibold dark:bg-orange-500/[0.12]'
                        : 'hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    <td className="py-3.5 pl-5 pr-2 sm:pl-6">
                      <div className="flex items-center gap-1.5">
                        {row.isFinal && (
                          <Flag className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                        )}
                        <span
                          className={
                            row.isFinal
                              ? 'text-orange-600 dark:text-orange-400'
                              : 'font-medium text-zinc-800 dark:text-zinc-200'
                          }
                        >
                          {formatKm(row.milestoneKm)}
                          <span className="ml-0.5 text-xs font-normal text-zinc-400 dark:text-zinc-500">
                            km
                          </span>
                        </span>
                        {isPartialSegment && (
                          <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-normal text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                            +{formatKm(row.segmentKm)}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-2 py-3.5 text-right text-zinc-500 dark:text-zinc-400">
                      {row.paceText}
                    </td>

                    <td className="px-2 py-3.5 text-right text-zinc-600 dark:text-zinc-300">
                      {row.segmentTimeText}
                    </td>

                    <td
                      className={`py-3.5 pl-2 pr-5 text-right font-semibold sm:pr-6 ${
                        row.isFinal
                          ? 'text-orange-600 dark:text-orange-400'
                          : 'text-zinc-900 dark:text-zinc-50'
                      }`}
                    >
                      {row.cumulativeTimeText}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
});
