import type { Messages } from '../types';

// 日文语言包
export const ja: Messages = {
  header: {
    tagline: 'マラソン・ランニングペース計算機',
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
  guide: {
    benchmarksTitle: 'マラソン目標タイム別ペース早見表',
    benchmarksSubtitle: '世界陸連公認距離に基づく1km平均ペースと時速（km/h）の換算一覧',
    columns: {
      event: '目標タイム',
      distance: '距離',
      targetTime: '完走タイム',
      pace: '平均ペース',
      speed: '時速換算',
    },
    events: {
      fiveK20: '5km 20分切り',
      tenK45: '10km 45分切り',
      tenK50: '10km 50分切り',
      half130: 'ハーフ 90分切り',
      half200: 'ハーフ 2時間切り',
      full300: 'フル サブ3 (3時間切り)',
      full330: 'フル サブ3.5 (3時間30分)',
      full400: 'フル サブ4 (4時間切り)',
    },
    faqTitle: 'ペース計算式とよくある質問',
    faqSubtitle: 'サブ3・サブ4の目安ペースや時速変換、スプリット計算の解説',
    faqs: [
      {
        question: 'フルマラソンでサブ3・サブ3.5・サブ4を達成するには1km何分ペースが必要ですか？',
        answer:
          'フルマラソン（42.195km）では、サブ3（3時間以内）は平均 4\'15"〜4\'16"/km（時速約14.1km）、サブ3.5（3時間30分以内）は平均 4\'59"/km（時速約12.1km）、サブ4（4時間以内）は平均 5\'41"/km（時速約10.5km）が目安となります。',
      },
      {
        question: 'ハーフマラソンとフルマラソンの正確な距離は何キロですか？',
        answer:
          '世界陸連（World Athletics）公認の正式距離は、フルマラソンが 42.195km、ハーフマラソンが 21.0975km です。RunCaleは小数点以下4桁まで正確に計算し、端数区間を含めた累計タイムのズレを防ぎます。',
      },
      {
        question: 'ランニングのペース（分/km）をトレッドミルの時速（km/h）に変換するには？',
        answer:
          '「時速 (km/h) = 3600 ÷ 1kmあたりの秒数」で算出できます。例えば 5\'00"/km（300秒）は 12.0 km/h、4\'30"/km（270秒）は 13.3 km/h、6\'00"/km（360秒）は 10.0 km/h です。',
      },
      {
        question: '1kmごと・5kmごとの通過スプリットタイムはどのように確認できますか？',
        answer:
          '距離（5km・10km・ハーフ・フル、または任意の距離）を選び、目標ペースまたは目標完走タイムを入力すると双方向で自動計算されます。スプリット表の右上から 1km 刻みと 5km 刻みをワンタップで切り替えられます。',
      },
    ],
  },
  footer: {
    summary: 'RunCale — ランナーのための無料オンラインマラソン・ランニングペース＆完走タイム計算ツール。',
    languagesLabel: '対応言語',
  },
};
