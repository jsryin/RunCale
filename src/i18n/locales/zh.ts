import type { Messages } from '../types';

// 简体中文语言包
export const zh: Messages = {
  header: {
    tagline: '马拉松与跑步配速计算器',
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
  guide: {
    benchmarksTitle: '马拉松与常见路跑目标配速速查表',
    benchmarksSubtitle: '基于世界田联标准距离精确换算平均配速与巡航时速',
    columns: {
      event: '赛事目标',
      distance: '标准距离',
      targetTime: '目标完赛用时',
      pace: '平均配速',
      speed: '折算时速',
    },
    events: {
      fiveK20: '5 公里进 20 分',
      tenK45: '10 公里进 45 分',
      tenK50: '10 公里进 50 分',
      half130: '半马破 130',
      half200: '半马破 200',
      full300: '全马破三 (Sub 3:00)',
      full330: '全马 330 (Sub 3:30)',
      full400: '全马破四 (Sub 4:00)',
    },
    faqTitle: '配速换算公式与常见问题',
    faqSubtitle: '跑步配速、时速换算与马拉松分段策略说明',
    faqs: [
      {
        question: '全程马拉松“破三”、“330”和“破四”分别需要什么配速？',
        answer:
          '全程马拉松标准距离为 42.195 公里。全马破三（3 小时内完赛）平均配速需达到 4\'15"~4\'16"/km（约 14.1 km/h）；全马 3 小时 30 分完赛平均配速约为 4\'59"/km（约 12.1 km/h）；全马破四（4 小时内完赛）平均配速约为 5\'41"/km（约 10.5 km/h）。',
      },
      {
        question: '半程马拉松与全程马拉松的精确公里数是多少？',
        answer:
          '按照世界田联（World Athletics）标准，全程马拉松精确距离为 42.195 公里，半程马拉松精确距离为 21.0975 公里。RunCale 支持最多 4 位小数精度运算，确保半马与全马末尾冲刺路段的用时无舍入累计误差。',
      },
      {
        question: '跑步配速（分/公里）如何换算为跑步机时速（km/h）？',
        answer:
          '换算公式为：时速 (km/h) = 3600 ÷ 每公里总秒数。例如 5\'00"/km 等于每公里 300 秒，对应时速为 3600 ÷ 300 = 12.0 km/h；4\'30"/km（270 秒）对应 13.3 km/h；6\'00"/km（360 秒）对应 10.0 km/h。',
      },
      {
        question: '如何使用 RunCale 规划比赛每公里或每 5 公里分段计时？',
        answer:
          '先选择或输入比赛距离（如 5 公里、10 公里、半马或全马），再输入目标配速或目标完赛时间，二者会自动双向换算。右侧分段表支持一键切换 1 km 与 5 km 步长，实时生成各个计时点的分段耗时与累计过线用时。',
      },
    ],
  },
  footer: {
    summary: 'RunCale — 面向全球跑者的免费在线马拉松与路跑配速、完赛时间及分段计算工具。',
    languagesLabel: '多语言版本',
  },
};
