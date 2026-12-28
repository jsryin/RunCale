// 计算驱动维度：固定配速算用时 | 固定用时算配速
export type CalcDriver = 'pace' | 'time';

// 预设距离标识类型
export type PresetKey = '5k' | '10k' | 'half' | 'full';

// 预设距离标签结构
export interface DistancePreset {
  key: PresetKey;
  value: number;
}

// 配速输入拆分结构（分'秒"）
export interface PaceParts {
  minutes: string;
  seconds: string;
}

// 用时输入拆分结构（时:分:秒）
export interface TimeParts {
  hours: string;
  minutes: string;
  seconds: string;
}

// 分段详情行数据结构
export interface SplitItem {
  index: number;
  milestoneKm: number;
  segmentKm: number;
  paceText: string;
  segmentTimeText: string;
  cumulativeTimeText: string;
  isFinal: boolean;
}
