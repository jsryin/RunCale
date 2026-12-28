import type { PresetKey } from '../types/running';

// 支持的语言类型：简体中文 | 英文 | 日文
export type Locale = 'zh' | 'en' | 'ja';

// 语言切换选项结构
export interface LocaleOption {
  code: Locale;
  // 切换按钮上展示的紧凑名称
  shortLabel: string;
  // 下拉列表中展示的母语全称
  nativeLabel: string;
  // 对应的标准 HTML lang 属性值
  htmlLang: string;
}

// 多语言字典结构定义（编译期强约束，防止漏译）
export interface Messages {
  header: {
    switchLanguage: string;
    toggleTheme: string;
  };
  distance: {
    label: string;
    inputAria: string;
    clearAria: string;
    presets: Record<PresetKey, string>;
  };
  paceTime: {
    pace: string;
    paceMinutesAria: string;
    paceSecondsAria: string;
    time: string;
    timeFormatHint: string;
    timeHoursAria: string;
    timeMinutesAria: string;
    timeSecondsAria: string;
  };
  splits: {
    milestone: string;
    pace: string;
    segmentTime: string;
    cumulativeTime: string;
  };
}
