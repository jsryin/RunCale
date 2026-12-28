import type { Messages } from '../types';

// 日文语言包
export const ja: Messages = {
  header: {
    switchLanguage: '言語を切り替え',
    toggleTheme: 'テーマを切り替え',
  },
  distance: {
    label: '距離',
    inputAria: '距離 (km)',
    clearAria: '距離をクリア',
    presets: {
      '5k': '5km',
      '10k': '10km',
      half: 'ハーフ',
      full: 'フル',
    },
  },
  paceTime: {
    pace: 'ペース',
    paceMinutesAria: 'ペース（分）',
    paceSecondsAria: 'ペース（秒）',
    time: 'タイム',
    timeFormatHint: '時 : 分 : 秒',
    timeHoursAria: '時間',
    timeMinutesAria: '分',
    timeSecondsAria: '秒',
  },
  splits: {
    milestone: '距離',
    pace: 'ペース',
    segmentTime: '区間',
    cumulativeTime: '累計',
  },
};
