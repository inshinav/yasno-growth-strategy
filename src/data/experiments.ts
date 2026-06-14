// Бэклог гипотез (ICE качественно) + роадмап разворачивания.
import type { LoopKey } from './loops'

export type Grade = 'выс' | 'сред' | 'низ'

export type Hypothesis = {
  id: string
  title: string
  i: Grade
  c: Grade
  e: Grade
  /** к какой петле / ставке относится */
  link: string
  loops: LoopKey[]
}

export const backlog: Hypothesis[] = [
  {
    id: 'H1',
    title: 'Диагностика-дверь + шеринговый результат',
    i: 'выс',
    c: 'сред',
    e: 'сред',
    link: 'петля 1',
    loops: ['trust'],
  },
  {
    id: 'H2',
    title: 'Бережный CRM-каскад перехода 1→2',
    i: 'выс',
    c: 'выс',
    e: 'выс',
    link: 'петля 4',
    loops: ['outcome'],
  },
  {
    id: 'H3',
    title: 'AI-матчинг: match-confidence, re-match',
    i: 'выс',
    c: 'сред',
    e: 'низ',
    link: 'петли 3, 4',
    loops: ['supply', 'outcome'],
  },
  {
    id: 'H4',
    title: 'GEO в ответах AI на симптомные запросы',
    i: 'сред',
    c: 'низ',
    e: 'сред',
    link: 'петля 1',
    loops: ['trust'],
  },
  {
    id: 'H5',
    title: 'B2B self-serve + research-PR',
    i: 'выс',
    c: 'низ',
    e: 'низ',
    link: 'ставка 3',
    loops: [],
  },
  {
    id: 'H6',
    title: 'Referral «подари сессию» после вехи',
    i: 'сред',
    c: 'сред',
    e: 'выс',
    link: 'петля 5',
    loops: ['referral'],
  },
  {
    id: 'H7',
    title: 'Reactivation на жизненных триггерах',
    i: 'сред',
    c: 'сред',
    e: 'сред',
    link: 'петля 4',
    loops: ['outcome'],
  },
  {
    id: 'H8',
    title: 'UGC- и амбассадорский движок',
    i: 'выс',
    c: 'сред',
    e: 'сред',
    link: 'петля 2',
    loops: ['ugc'],
  },
]

export type Phase = {
  index: string
  title: string
  items: string[]
}

export const roadmap: Phase[] = [
  {
    index: 'Фаза 1',
    title: 'Quick wins',
    items: [
      'H2 — каскад перехода 1→2',
      'H6 — referral «подари сессию»',
      'Диагностика-дверь, MVP',
      'Поднять Инсайт-движок на первом источнике данных',
    ],
  },
  {
    index: 'Фаза 2',
    title: 'Система',
    items: [
      'H8 — UGC-движок',
      'H1 — диагностика-дверь полноценно',
      'H7 — reactivation на триггерах',
      'Сегментация по состоянию',
      'Бэктест-контур движка',
    ],
  },
  {
    index: 'Фаза 3',
    title: 'Горизонт',
    items: [
      'H3 — AI-матчинг',
      'H4 — GEO',
      'H5 — B2B',
      'Бандиты + sequential вживую',
      'Предиктив и next-best-action',
    ],
  },
]
