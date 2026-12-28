import type { Messages } from '../types';

// 英文语言包
export const en: Messages = {
  header: {
    switchLanguage: 'Switch language',
    toggleTheme: 'Toggle theme',
  },
  distance: {
    label: 'Distance',
    inputAria: 'Distance (km)',
    clearAria: 'Clear distance',
    presets: {
      '5k': '5K',
      '10k': '10K',
      half: 'Half',
      full: 'Full',
    },
  },
  paceTime: {
    pace: 'Pace',
    paceMinutesAria: 'Pace minutes',
    paceSecondsAria: 'Pace seconds',
    time: 'Time',
    timeFormatHint: 'H : M : S',
    timeHoursAria: 'Hours',
    timeMinutesAria: 'Minutes',
    timeSecondsAria: 'Seconds',
  },
  splits: {
    milestone: 'Distance',
    pace: 'Pace',
    segmentTime: 'Split',
    cumulativeTime: 'Total',
  },
};
