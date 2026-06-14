// Что мы уже сделали — модули, привязанные к ставкам и петлям.
// Доказательство, что стратегия исполняется, а не только декларируется.
import type { LoopKey } from './loops'

export type ModuleKind = 'funnel' | 'enablement' | 'core'

export type GrowthModule = {
  index: string
  title: string
  kind: ModuleKind
  /** к какой ставке/слою относится */
  role: string
  /** какой эффект закрывает */
  does: string
  /** какие петли крутит */
  loops: LoopKey[]
}

export const modules: GrowthModule[] = [
  {
    index: '01',
    title: 'Перевёрнутая воронка',
    kind: 'funnel',
    role: 'Ставка 2 · активация',
    does: 'Ценность до покупки: человек получает пользу раньше, чем платит. Снижает страх первого шага и кормит активацию.',
    loops: ['trust', 'outcome'],
  },
  {
    index: '02',
    title: 'CRM Lifecycle поверх Mindbox',
    kind: 'funnel',
    role: 'Ставка 2 · удержание / LT',
    does: 'Слой бережных каскадов: переход 1→2, re-match, возвраты. Mindbox — это слой под нами, а не замена.',
    loops: ['outcome', 'referral', 'supply'],
  },
  {
    index: '03',
    title: 'UGC- и амбассадорский движок',
    kind: 'funnel',
    role: 'Ставка 1 · охват',
    does: 'Истории клиентов и психологов как охват и дестигматизация — замена сжавшемуся инфлюенс-каналу.',
    loops: ['trust', 'ugc'],
  },
  {
    index: '04',
    title: 'Дайджест-бот «Ясновидец»',
    kind: 'enablement',
    role: 'операционка',
    does: 'Скорость growth review: команда видит сигналы и результаты быстрее, цикл проверки короче.',
    loops: [],
  },
  {
    index: '05',
    title: 'AI-обучающий бот команды',
    kind: 'enablement',
    role: 'операционка',
    does: 'AI встроен в процессы роста: общий язык гипотез, онбординг, качество предложения.',
    loops: ['supply'],
  },
  {
    index: '06',
    title: 'Инсайт-движок (Growth Engine)',
    kind: 'core',
    role: 'ядро',
    does: 'Автоматизация всего цикла гипотез: от инсайта из данных до проверки пачками. Собран вайб-кодингом.',
    loops: ['trust', 'outcome'],
  },
]
