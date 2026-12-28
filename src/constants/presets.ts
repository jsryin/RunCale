import type { DistancePreset } from '../types/running';

// 常用跑步距离快捷标签
export const DISTANCE_PRESETS: DistancePreset[] = [
  { label: '5 公里', value: 5 },
  { label: '10 公里', value: 10 },
  { label: '半马', value: 21.0975 },
  { label: '全马', value: 42.195 },
];

// 最大支持计算距离（公里），防止异常超大输入影响渲染性能
export const MAX_DISTANCE_KM = 999.9999;

// 默认初始状态：10 公里，5'00" 配速
export const DEFAULT_DISTANCE = '10';
export const DEFAULT_PACE = { minutes: '5', seconds: '00' };
export const DEFAULT_TIME = { hours: '00', minutes: '50', seconds: '00' };
