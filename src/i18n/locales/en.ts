import type { Messages } from '../types';

// 英文语言包
export const en: Messages = {
  header: {
    tagline: 'Marathon & Running Pace Calculator',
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
  guide: {
    benchmarksTitle: 'Marathon & Race Pace Reference Chart',
    benchmarksSubtitle: 'Exact average min/km pace and km/h speed for official World Athletics distances',
    columns: {
      event: 'Race Goal',
      distance: 'Distance',
      targetTime: 'Finish Time',
      pace: 'Avg Pace',
      speed: 'Speed',
    },
    events: {
      fiveK20: '5K Sub-20',
      tenK45: '10K Sub-45',
      tenK50: '10K Sub-50',
      half130: 'Half Marathon Sub-1:30',
      half200: 'Half Marathon Sub-2:00',
      full300: 'Full Marathon Sub-3:00',
      full330: 'Full Marathon Sub-3:30',
      full400: 'Full Marathon Sub-4:00',
    },
    faqTitle: 'Running Pace Formulas & FAQ',
    faqSubtitle: 'Key answers on marathon pacing, treadmill speed conversion, and race splits',
    faqs: [
      {
        question: 'What pace is required for a Sub-3, Sub-3:30, or Sub-4 marathon?',
        answer:
          'For an official 42.195 km full marathon: a Sub-3:00 finish requires an average pace of 4\'15"–4\'16"/km (14.1 km/h); a Sub-3:30 finish requires 4\'59"/km (12.1 km/h); and a Sub-4:00 finish requires 5\'41"/km (10.5 km/h).',
      },
      {
        question: 'What are the exact distances of a Half Marathon and Full Marathon in kilometers?',
        answer:
          'Under World Athletics rules, a Full Marathon is exactly 42.195 km and a Half Marathon is exactly 21.0975 km. RunCale calculates up to 4 decimal places so cumulative split times match your target finish time without rounding drift.',
      },
      {
        question: 'How do I convert running pace (min/km) to treadmill speed (km/h)?',
        answer:
          'Divide 3600 by your total seconds per kilometer: Speed (km/h) = 3600 / Pace (sec/km). For example, 5\'00"/km (300 seconds) equals 12.0 km/h, 4\'30"/km (270 seconds) equals 13.3 km/h, and 6\'00"/km (360 seconds) equals 10.0 km/h.',
      },
      {
        question: 'How can I calculate 1 km and 5 km race splits with RunCale?',
        answer:
          'Select a preset race distance (5K, 10K, Half, Full) or type a custom kilometer distance, then enter either your target pace or target finish time. Toggle between 1 km and 5 km steps in the splits table to view segment and cumulative checkpoint times.',
      },
    ],
  },
  footer: {
    summary: 'RunCale — Free online marathon and running pace, finish time, and split calculator for runners worldwide.',
    languagesLabel: 'Languages',
  },
};
