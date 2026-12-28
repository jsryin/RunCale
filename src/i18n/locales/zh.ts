import type { Messages } from '../types';

// 简体中文语言包
export const zh: Messages = {
  header: {
    switchLanguage: '切换语言',
    toggleTheme: '切换深浅色主题',
  },
  distance: {
    label: '距离',
    inputAria: '距离（公里）',
    clearAria: '清空距离',
    presets: {
      '5k': '5 公里',
      '10k': '10 公里',
      half: '半马',
      full: '全马',
    },
  },
  paceTime: {
    pace: '配速',
    paceMinutesAria: '配速分钟',
    paceSecondsAria: '配速秒数',
    time: '用时',
    timeFormatHint: '时 : 分 : 秒',
    timeHoursAria: '用时小时',
    timeMinutesAria: '用时分钟',
    timeSecondsAria: '用时秒数',
  },
  splits: {
    milestone: '里程',
    pace: '配速',
    segmentTime: '距离用时',
    cumulativeTime: '累计用时',
  },
};
