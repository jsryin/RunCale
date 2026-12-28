import { MAX_DISTANCE_KM } from '../constants/presets';
import type { PaceParts, SplitItem, TimeParts } from '../types/running';

// 消除浮点数运算尾数误差，保留最多 4 位小数（精确覆盖半马 21.0975 km）
export function roundKm(value: number): number {
  return Math.round(value * 10000) / 10000;
}

// 安全解析距离字符串为非负浮点数
export function parseDistance(raw: string): number {
  if (!raw) return 0;
  const parsed = Number.parseFloat(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return 0;
  return Math.min(roundKm(parsed), MAX_DISTANCE_KM);
}

// 格式化公里数显示，去除末尾多余零
export function formatKm(km: number): string {
  return Number(km.toFixed(4)).toString();
}

// 将配速结构转换为总秒数
export function pacePartsToSeconds(pace: PaceParts): number {
  const min = Number.parseInt(pace.minutes || '0', 10) || 0;
  const sec = Number.parseInt(pace.seconds || '0', 10) || 0;
  return Math.max(0, min * 60 + sec);
}

// 将秒数拆分为标准配速结构
export function secondsToPaceParts(exactSeconds: number): PaceParts {
  const total = Math.max(0, Math.round(exactSeconds));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return {
    minutes: String(minutes),
    seconds: String(seconds).padStart(2, '0'),
  };
}

// 将用时结构转换为总秒数
export function timePartsToSeconds(time: TimeParts): number {
  const hours = Number.parseInt(time.hours || '0', 10) || 0;
  const minutes = Number.parseInt(time.minutes || '0', 10) || 0;
  const seconds = Number.parseInt(time.seconds || '0', 10) || 0;
  return Math.max(0, hours * 3600 + minutes * 60 + seconds);
}

// 将秒数拆分为标准用时结构
export function secondsToTimeParts(exactSeconds: number): TimeParts {
  const total = Math.max(0, Math.round(exactSeconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

// 格式化配速文本，例如 5'00"
export function formatPaceText(exactSeconds: number): string {
  if (exactSeconds <= 0 || !Number.isFinite(exactSeconds)) return "--'--\"";
  const { minutes, seconds } = secondsToPaceParts(exactSeconds);
  return `${minutes}'${seconds}"`;
}

// 格式化时长文本，小于 1 小时为 MM:SS，大于等于 1 小时为 H:MM:SS
export function formatDurationText(exactSeconds: number): string {
  if (exactSeconds <= 0 || !Number.isFinite(exactSeconds)) return '00:00';
  const total = Math.max(0, Math.round(exactSeconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

// 计算折算时速（km/h）
export function formatSpeedKmh(exactPaceSeconds: number): string {
  if (exactPaceSeconds <= 0 || !Number.isFinite(exactPaceSeconds)) return '0.0';
  return (3600 / exactPaceSeconds).toFixed(1);
}

// 根据总距离获取默认分段步长：小于 5 公里按每公里，大于等于 5 公里按每 5 公里
export function getDefaultSplitStep(distanceKm: number): 1 | 5 {
  return distanceKm < 5 ? 1 : 5;
}

// 生成零累计舍入误差的分段配速与耗时列表
export function buildSplits(
  distanceKm: number,
  exactPaceSeconds: number,
  stepKm: 1 | 5
): SplitItem[] {
  if (distanceKm <= 0 || exactPaceSeconds <= 0 || !Number.isFinite(exactPaceSeconds)) {
    return [];
  }

  const milestones: number[] = [];
  let cursor = stepKm;
  while (cursor < distanceKm - 0.00005) {
    milestones.push(roundKm(cursor));
    cursor += stepKm;
  }
  milestones.push(roundKm(distanceKm));

  const paceText = formatPaceText(exactPaceSeconds);
  let prevKm = 0;
  let prevCumSec = 0;

  return milestones.map((milestoneKm, index) => {
    const segmentKm = roundKm(milestoneKm - prevKm);
    const cumSec = Math.round(milestoneKm * exactPaceSeconds);
    const segSec = Math.max(0, cumSec - prevCumSec);

    prevKm = milestoneKm;
    prevCumSec = cumSec;

    return {
      index: index + 1,
      milestoneKm,
      segmentKm,
      paceText,
      segmentTimeText: formatDurationText(segSec),
      cumulativeTimeText: formatDurationText(cumSec),
      isFinal: index === milestones.length - 1,
    };
  });
}
