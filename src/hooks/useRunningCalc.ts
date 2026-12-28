import { useCallback, useMemo, useState } from 'react';
import {
  DEFAULT_DISTANCE,
  DEFAULT_PACE,
  DEFAULT_TIME,
  MAX_DISTANCE_KM,
} from '../constants/presets';
import type { CalcDriver, PaceParts, TimeParts } from '../types/running';
import {
  buildSplits,
  formatSpeedKmh,
  getDefaultSplitStep,
  pacePartsToSeconds,
  parseDistance,
  secondsToPaceParts,
  secondsToTimeParts,
  timePartsToSeconds,
} from '../utils/calculator';

// 清洗距离输入，仅保留合法数字与单个小数点（最多 4 位小数）
function sanitizeDistanceInput(raw: string): string | null {
  if (raw === '') return '';
  if (!/^\d{0,3}(\.\d{0,4})?$/.test(raw)) return null;
  const num = Number.parseFloat(raw);
  if (Number.isFinite(num) && num > MAX_DISTANCE_KM) return String(MAX_DISTANCE_KM);
  return raw;
}

export function useRunningCalc() {
  const [distanceInput, setDistanceInput] = useState<string>(DEFAULT_DISTANCE);
  const [pace, setPace] = useState<PaceParts>(DEFAULT_PACE);
  const [time, setTime] = useState<TimeParts>(DEFAULT_TIME);
  const [driver, setDriver] = useState<CalcDriver>('pace');
  const [customStep, setCustomStep] = useState<1 | 5 | null>(null);

  const distanceKm = useMemo(() => parseDistance(distanceInput), [distanceInput]);

  // 根据当前驱动方同步联动值
  const syncByDistance = useCallback(
    (nextDistKm: number, activeDriver: CalcDriver, curPace: PaceParts, curTime: TimeParts) => {
      if (nextDistKm <= 0) return;
      if (activeDriver === 'pace') {
        const paceSec = pacePartsToSeconds(curPace);
        setTime(secondsToTimeParts(nextDistKm * paceSec));
      } else {
        const timeSec = timePartsToSeconds(curTime);
        setPace(secondsToPaceParts(timeSec / nextDistKm));
      }
    },
    []
  );

  // 手动输入距离
  const handleDistanceChange = useCallback(
    (raw: string) => {
      const cleaned = sanitizeDistanceInput(raw);
      if (cleaned === null) return;
      setDistanceInput(cleaned);
      setCustomStep(null);
      syncByDistance(parseDistance(cleaned), driver, pace, time);
    },
    [driver, pace, syncByDistance, time]
  );

  // 点击快捷预设标签填入距离
  const handleSelectPreset = useCallback(
    (presetKm: number) => {
      const text = String(presetKm);
      setDistanceInput(text);
      setCustomStep(null);
      syncByDistance(presetKm, driver, pace, time);
    },
    [driver, pace, syncByDistance, time]
  );

  // 输入配速（自动切换为配速驱动用时）
  const handlePaceChange = useCallback(
    (field: keyof PaceParts, raw: string) => {
      const maxLen = field === 'minutes' ? 3 : 2;
      if (!new RegExp(`^\\d{0,${maxLen}}$`).test(raw)) return;

      const nextPace = { ...pace, [field]: raw };
      setPace(nextPace);
      setDriver('pace');

      if (distanceKm > 0) {
        const paceSec = pacePartsToSeconds(nextPace);
        setTime(secondsToTimeParts(distanceKm * paceSec));
      }
    },
    [distanceKm, pace]
  );

  // 配速输入框失焦规范化（秒数进位与补零）
  const handlePaceBlur = useCallback(() => {
    setPace((prev) => secondsToPaceParts(pacePartsToSeconds(prev)));
  }, []);

  // 快捷微调配速秒数
  const handleAdjustPace = useCallback(
    (deltaSeconds: number) => {
      const currentSec = pacePartsToSeconds(pace);
      const nextSec = Math.max(1, Math.min(3599, currentSec + deltaSeconds));
      const nextPace = secondsToPaceParts(nextSec);
      setPace(nextPace);
      setDriver('pace');

      if (distanceKm > 0) {
        setTime(secondsToTimeParts(distanceKm * nextSec));
      }
    },
    [distanceKm, pace]
  );

  // 输入用时（自动切换为用时驱动配速）
  const handleTimeChange = useCallback(
    (field: keyof TimeParts, raw: string) => {
      const maxLen = field === 'hours' ? 3 : 2;
      if (!new RegExp(`^\\d{0,${maxLen}}$`).test(raw)) return;

      const nextTime = { ...time, [field]: raw };
      setTime(nextTime);
      setDriver('time');

      if (distanceKm > 0) {
        const timeSec = timePartsToSeconds(nextTime);
        setPace(secondsToPaceParts(timeSec / distanceKm));
      }
    },
    [distanceKm, time]
  );

  // 用时输入框失焦规范化（分秒进位与两位补零）
  const handleTimeBlur = useCallback(() => {
    setTime((prev) => secondsToTimeParts(timePartsToSeconds(prev)));
  }, []);

  // 快捷微调用时秒数
  const handleAdjustTime = useCallback(
    (deltaSeconds: number) => {
      const currentSec = timePartsToSeconds(time);
      const nextSec = Math.max(1, Math.min(359999, currentSec + deltaSeconds));
      const nextTime = secondsToTimeParts(nextSec);
      setTime(nextTime);
      setDriver('time');

      if (distanceKm > 0) {
        setPace(secondsToPaceParts(nextSec / distanceKm));
      }
    },
    [distanceKm, time]
  );

  // 手动切换计算锁定维度，保持两端显示数值严格一致
  const handleSwitchDriver = useCallback(
    (target: CalcDriver) => {
      setDriver(target);
      if (distanceKm <= 0) return;
      if (target === 'pace') {
        setTime(secondsToTimeParts(distanceKm * pacePartsToSeconds(pace)));
      } else {
        setPace(secondsToPaceParts(timePartsToSeconds(time) / distanceKm));
      }
    },
    [distanceKm, pace, time]
  );

  // 计算精确配速秒数，保证分段耗时总和与目标用时严格一致
  const exactPaceSeconds = useMemo(() => {
    if (distanceKm <= 0) return pacePartsToSeconds(pace);
    if (driver === 'time') {
      const totalSec = timePartsToSeconds(time);
      return totalSec > 0 ? totalSec / distanceKm : 0;
    }
    return pacePartsToSeconds(pace);
  }, [distanceKm, driver, pace, time]);

  // 当前生效的分段步长（默认小于 5 公里为 1 公里，大于等于 5 公里为 5 公里）
  const defaultStep = getDefaultSplitStep(distanceKm);
  const activeStep: 1 | 5 = distanceKm <= 1 ? 1 : (customStep ?? defaultStep);

  // 分段列表与时速数据
  const splits = useMemo(
    () => buildSplits(distanceKm, exactPaceSeconds, activeStep),
    [activeStep, distanceKm, exactPaceSeconds]
  );

  const speedKmh = useMemo(() => formatSpeedKmh(exactPaceSeconds), [exactPaceSeconds]);

  return {
    distanceInput,
    distanceKm,
    pace,
    time,
    driver,
    activeStep,
    splits,
    speedKmh,
    setCustomStep,
    handleDistanceChange,
    handleSelectPreset,
    handlePaceChange,
    handlePaceBlur,
    handleAdjustPace,
    handleTimeChange,
    handleTimeBlur,
    handleAdjustTime,
    handleSwitchDriver,
  };
}
