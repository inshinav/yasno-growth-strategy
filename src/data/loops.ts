// Петли роста — ядро сайта и данные для сигнатуры-маховика.
// 5 петель компаундятся и питают друг друга. Контент — голос «мы», из брифа.

export type LoopKey = 'trust' | 'ugc' | 'supply' | 'outcome' | 'referral'

// Тинт петли = цвет в маховике. Тональная семья с CRM-палитрой.
export const loopTints: Record<LoopKey, string> = {
  trust: 'var(--loop-trust)',
  ugc: 'var(--loop-ugc)',
  supply: 'var(--loop-supply)',
  outcome: 'var(--loop-outcome)',
  referral: 'var(--loop-referral)',
}

export type DriveRef = { index: string; label: string }
export type AccelRef = { id: string; label: string }

export type Loop = {
  n: number
  key: LoopKey
  /** короткое имя для узла маховика */
  label: string
  /** к какой ставке тяготеет */
  bet: string
  tagline: string
  tint: LoopKey
  /** один абзац: как петля компаундится */
  summary: string
  /** звенья цикла — рисуют замкнутую цепочку */
  chain: string[]
  /** что крутит петлю уже сейчас (модули) */
  drives: DriveRef[]
  /** какие гипотезы её ускорят */
  accelerators: AccelRef[]
}

export const loops: Loop[] = [
  {
    n: 1,
    key: 'trust',
    label: 'Доверие',
    bet: 'Ставка 1',
    tagline: 'доверие как канал',
    tint: 'trust',
    summary:
      'Контент, тесты и попадание в выдачу и в ответы AI снимают стигму и приводят человека на симптомном запросе. Охват дешёвый и компаундящийся — это наш ответ на сжатие платных каналов.',
    chain: [
      'тесты + контент',
      'SEO и GEO',
      'находят нас на симптомном запросе',
      'конверсия',
      'исход',
      'отзывы и UGC',
      'авторитет',
    ],
    drives: [
      { index: '03', label: 'UGC- и амбассадорский движок' },
      { index: '01', label: 'Перевёрнутая воронка' },
    ],
    accelerators: [
      { id: 'H1', label: 'Диагностика-дверь + шеринговый результат' },
      { id: 'H4', label: 'GEO в ответах AI на симптомные запросы' },
    ],
  },
  {
    n: 2,
    key: 'ugc',
    label: 'Опыт',
    bet: 'Ставка 1',
    tagline: 'опыт, которым делятся',
    tint: 'ugc',
    summary:
      'Клиенты и психологи делятся опытом — это и дестигматизация, и охват. Новые люди приходят на живые истории, часть из них делится дальше. Социальное доказательство вместо сжавшегося Instagram.',
    chain: [
      'клиенты и психологи делятся опытом',
      'дестигматизация + охват',
      'новые клиенты',
      'делятся дальше',
    ],
    drives: [{ index: '03', label: 'UGC- и амбассадорский движок' }],
    accelerators: [{ id: 'H8', label: 'UGC- и амбассадорский движок как система' }],
  },
  {
    n: 3,
    key: 'supply',
    label: 'Supply',
    bet: 'Ставка 2',
    tagline: 'двусторонняя петля',
    tint: 'supply',
    summary:
      'Больше качественных терапевтов — лучше матчинг — лучше исходы — выше удержание и сарафан — больше спроса, который притягивает сильных терапевтов. Качество предложения и качество исхода тянут друг друга.',
    chain: [
      'больше качественных терапевтов',
      'лучше матчинг',
      'лучше исходы',
      'удержание + сарафан',
      'больше спроса',
    ],
    drives: [
      { index: '02', label: 'CRM Lifecycle поверх Mindbox' },
      { index: '05', label: 'AI-обучающий бот команды' },
    ],
    accelerators: [{ id: 'H3', label: 'AI-матчинг: match-confidence, re-match' }],
  },
  {
    n: 4,
    key: 'outcome',
    label: 'Исход',
    bet: 'Ставка 2',
    tagline: 'исход как двигатель',
    tint: 'outcome',
    summary:
      'Лучше подбор и первая сессия — выше переход 1→2 — длиннее LT — больше историй «мне помогло». Именно они тянут referral и возвраты. Результат клиента — это и есть продуктовый двигатель роста.',
    chain: [
      'лучше подбор + первая сессия',
      'выше 1→2',
      'длиннее LT',
      'больше «мне помогло»',
      'referral и возвраты',
    ],
    drives: [
      { index: '01', label: 'Перевёрнутая воронка' },
      { index: '02', label: 'CRM Lifecycle поверх Mindbox' },
    ],
    accelerators: [
      { id: 'H2', label: 'Бережный CRM-каскад перехода 1→2' },
      { id: 'H3', label: 'AI-матчинг: match-confidence, re-match' },
      { id: 'H7', label: 'Reactivation на жизненных триггерах' },
    ],
  },
  {
    n: 5,
    key: 'referral',
    label: 'Referral',
    bet: 'Ставка 2',
    tagline: 'referral через исход',
    tint: 'referral',
    summary:
      'Хороший исход рождает «подари сессию» — без удешевления бренда. Рекомендуют не промокод, а ясность. Новый клиент приходит с высоким доверием — петля замыкается обратно в исход.',
    chain: [
      'исход',
      '«подари сессию» без скидки',
      'новый клиент с высоким доверием',
      'снова исход',
    ],
    drives: [{ index: '02', label: 'CRM Lifecycle поверх Mindbox' }],
    accelerators: [{ id: 'H6', label: 'Referral «подари сессию» после вехи прогресса' }],
  },
]
