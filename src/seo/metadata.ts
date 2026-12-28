import type { BenchmarkKey, Locale } from '../i18n/types';
import { formatDurationText, formatKm, formatPaceText, formatSpeedKmh } from '../utils/calculator';

// 单语言 SEO 与社交分享元数据结构
export interface LocaleSeoMeta {
  title: string;
  description: string;
  keywords: string;
  ogLocale: string;
  ogImageAlt: string;
  appName: string;
  shortName: string;
  featureList: readonly string[];
}

// 标准赛事配速基准行数据结构
export interface PaceBenchmarkRow {
  key: BenchmarkKey;
  distanceText: string;
  targetTimeText: string;
  paceText: string;
  speedText: string;
}

export const BRAND_NAME = 'RunCale';
export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_WIDTH = '1200';
export const OG_IMAGE_HEIGHT = '630';

// 三语精准本地化 SEO 元信息（贴合各语种母语跑者真实搜索习惯）
export const SEO_META_MAP: Record<Locale, LocaleSeoMeta> = {
  zh: {
    title: 'RunCale - 马拉松与跑步配速计算器 | 完赛用时换算与分段配速表',
    description:
      '免费在线马拉松与跑步配速计算器。支持 5 公里、10 公里、半程马拉松（21.0975km）、全程马拉松（42.195km）及自定义距离的配速、完赛时间、时速（km/h）双向实时换算与 1km/5km 分段计时表。',
    keywords:
      '马拉松配速计算器,跑步配速计算器,半马配速表,全马配速表,马拉松完赛时间计算,配速换算时速,破三配速,破四配速,跑步分段计时,RunCale',
    ogLocale: 'zh_CN',
    ogImageAlt: 'RunCale 马拉松与跑步配速计算器 - 距离、配速、完赛用时与分段表',
    appName: 'RunCale 马拉松配速计算器',
    shortName: 'RunCale',
    featureList: [
      '跑步距离、配速（分/公里）与完赛总用时双向实时换算',
      '内置 5 公里、10 公里、半程马拉松（21.0975 km）、全程马拉松（42.195 km）标准预设',
      '零累计舍入误差的 1 km 与 5 km 分段计时与累计过线时间表',
      '跑步配速与跑步机巡航时速（km/h）同步折算',
    ],
  },
  en: {
    title: 'RunCale - Marathon & Running Pace Calculator | Finish Time & Splits',
    description:
      'Free online marathon and running pace calculator. Instantly convert pace (min/km), finish time, and treadmill speed (km/h) with exact 1km and 5km split tables for 5K, 10K, Half Marathon (21.0975 km), Full Marathon (42.195 km), or any custom distance.',
    keywords:
      'marathon pace calculator,running pace calculator,half marathon pace chart,5k 10k pace calculator,running splits calculator,min/km to km/h converter,marathon finish time predictor,sub 3 marathon pace,RunCale',
    ogLocale: 'en_US',
    ogImageAlt: 'RunCale Marathon & Running Pace Calculator - Pace, Finish Time & Split Chart',
    appName: 'RunCale Pace Calculator',
    shortName: 'RunCale',
    featureList: [
      'Two-way real-time calculation between running pace (min/km) and finish time',
      'Official World Athletics presets for 5K, 10K, Half Marathon (21.0975 km), and Full Marathon (42.195 km)',
      'Zero-drift 1 km and 5 km race split and cumulative checkpoint tables',
      'Instant conversion from running pace to treadmill speed (km/h)',
    ],
  },
  ja: {
    title: 'RunCale - マラソン・ランニングペース計算機 | 完走タイム換算・スプリット表',
    description:
      '無料のオンラインマラソン・ランニングペース計算ツール。5km・10km・ハーフマラソン（21.0975km）・フルマラソン（42.195km）や自由な距離から、1kmペース・目標完走タイム・時速（km/h）・1km/5km通過スプリット表を瞬時に双方向計算します。',
    keywords:
      'マラソン ペース計算,ランニング ペース計算機,フルマラソン 完走タイム 計算,ハーフマラソン ペース表,サブ3 ペース,サブ4 ペース,スプリットタイム 計算,ランニング 時速 変換,RunCale',
    ogLocale: 'ja_JP',
    ogImageAlt: 'RunCale マラソン・ランニングペース計算機 - ペース・完走タイム・スプリット表',
    appName: 'RunCale ペース計算機',
    shortName: 'RunCale',
    featureList: [
      '距離・1kmあたりのペース・目標完走タイムの双方向リアルタイム計算',
      '5km・10km・ハーフマラソン（21.0975km）・フルマラソン（42.195km）公認距離プリセット',
      '丸め誤差ゼロの1km刻み・5km刻みラップ＆累計スプリットタイム表',
      'ランニングペースからトレッドミル時速（km/h）への自動換算',
    ],
  },
};

// 原始基准定义：直接复用核心计算器函数生成展示文本，确保全站数学精度同源一致
const RAW_BENCHMARKS: ReadonlyArray<{
  key: BenchmarkKey;
  distanceKm: number;
  totalSeconds: number;
}> = [
  { key: 'fiveK20', distanceKm: 5, totalSeconds: 20 * 60 },
  { key: 'tenK45', distanceKm: 10, totalSeconds: 45 * 60 },
  { key: 'tenK50', distanceKm: 10, totalSeconds: 50 * 60 },
  { key: 'half130', distanceKm: 21.0975, totalSeconds: 90 * 60 },
  { key: 'half200', distanceKm: 21.0975, totalSeconds: 120 * 60 },
  { key: 'full300', distanceKm: 42.195, totalSeconds: 180 * 60 },
  { key: 'full330', distanceKm: 42.195, totalSeconds: 210 * 60 },
  { key: 'full400', distanceKm: 42.195, totalSeconds: 240 * 60 },
];

export const PACE_BENCHMARKS: readonly PaceBenchmarkRow[] = RAW_BENCHMARKS.map((item) => {
  const exactPaceSec = item.totalSeconds / item.distanceKm;
  return {
    key: item.key,
    distanceText: `${formatKm(item.distanceKm)} km`,
    targetTimeText: formatDurationText(item.totalSeconds),
    paceText: `${formatPaceText(exactPaceSec)}/km`,
    speedText: `${formatSpeedKmh(exactPaceSec)} km/h`,
  };
});

// 获取除当前语言外的其他 Open Graph 备选语言标识
export function getAlternateOgLocales(current: Locale): string[] {
  return (['zh', 'en', 'ja'] as const)
    .filter((code) => code !== current)
    .map((code) => SEO_META_MAP[code].ogLocale);
}
