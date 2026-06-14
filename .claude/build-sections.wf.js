export const meta = {
  name: 'yasno-growth-strategy-sections',
  description: 'Собрать 10 секционных React-компонентов сайта growth-стратегии Ясно по data/*.ts и строгому бренд-контракту',
  phases: [{ title: 'Sections', detail: '10 секций параллельно, каждый агент пишет один .tsx' }],
}

const DIR = 'C:/Users/Alex/yasno-growth-strategy/src/components'

const CONTRACT = `
Ты — senior frontend-инженер. Собираешь ОДНУ секцию одностраничного сайта
«Growth-стратегия Ясно: Доверие × Исход» — внутренний документ команды роста.
Семья: Vite + React 18 + TypeScript (strict) + Tailwind 3 + Framer Motion 11 + lucide-react.

ЖЁСТКИЕ ПРАВИЛА:
- Ты пишешь РОВНО ОДИН новый файл (свой компонент) и больше НИЧЕГО. НЕ трогай App.tsx,
  data-файлы, другие компоненты, конфиги. НЕ запускай npm / build / dev / git / install.
- Сначала ПРОЧИТАЙ для образца (это твой эталон стиля и API):
  - C:/Users/Alex/yasno-growth-strategy/src/components/Loops.tsx   (главный эталон: карточки, .card, .chip, dl, border-left тинт, Reveal)
  - C:/Users/Alex/yasno-growth-strategy/src/components/Section.tsx
  - C:/Users/Alex/yasno-growth-strategy/src/components/SectionHeader.tsx
  - C:/Users/Alex/yasno-growth-strategy/src/components/Reveal.tsx
  - C:/Users/Alex/yasno-growth-strategy/src/index.css   (токены + классы .card/.chip/.eyebrow/.data-mono/.shell/.hairline/.paper-grain)
  - свой data-файл (путь указан в задаче) — РЕНДЕРИШЬ ТОЛЬКО его содержимое.

ИМПОРТЫ (используй именно эти пути):
  import Section from './Section'                       // default; props: id?, divided?=true, className?
  import { SectionHeader } from './SectionHeader'       // props: index, kicker, title, intro?, className?
  import { Reveal, Stagger, StaggerItem } from './Reveal'
  import { soft, fadeUp, stagger, viewportOnce } from '../lib/motion'   // только если нужна кастомная анимация
  import { motion, useReducedMotion } from 'framer-motion'              // только если реально нужно
  import { ... } from '../data/<твой-файл>'
  import { ArrowRight } from 'lucide-react'             // иконки СКУПО, только если нужно

СТРУКТУРА КОМПОНЕНТА:
  - Оберни всё в <Section id="..."> (id из задачи).
  - Начни с <SectionHeader index="NN" kicker="..." title="..." intro="..." /> (значения из задачи).
  - Внутри используй Reveal / Stagger+StaggerItem для скролл-ревила. Без параллакса и лишней анимации.

ТОКЕНЫ И КЛАССЫ (Tailwind):
  цвета-классы: bg-paper bg-surface bg-surface-2 text-ink text-ink-soft text-blue text-blue-deep
  text-clay text-clay-deep text-care text-care-deep border-line ; тени shadow-card shadow-lift shadow-care ; ease-soft
  утилиты: .card .chip .eyebrow .data-mono .shell .hairline .paper-grain
  Семантика цвета: blue/blue-deep = доверие/активация (герой); care/care-deep = исход/позитив;
  clay/clay-deep = трение/«как НЕ надо», СКУПО. Цветной текст на светлом — только *-deep (контраст AA).
  Тинты 5 петель доступны как CSS-переменные: var(--loop-trust) var(--loop-ugc) var(--loop-supply)
  var(--loop-outcome) var(--loop-referral) — применяй через inline style при необходимости.

КАЧЕСТВО:
  - Mobile-first: одна колонка на мобайле, grid на sm:/lg:. Интерактив — фокусируемые <button>/<a>, aria-* по смыслу.
    Декоративный svg — aria-hidden. Контраст AA.
  - НЕ выдумывай текст и числа. Рендеришь только русские строки из data-файла. Sentence case, спокойно, по-человечески.
  - Моноширинный (.data-mono / font-mono) — для чисел, метрик, ID, тегов, формул. Заголовки h2–h4 уже идут font-display.
  - TS strict + noUnusedLocals/Parameters: без неиспользуемых импортов/переменных; type-only импорты через \`import type\`.
  - default export — компонент с именем ровно как в задаче. Визуально согласуй с Loops.tsx (радиус карточек, ритм, eyebrow, скупой цвет).

После записи файла НИЧЕГО не запускай. Верни ТОЛЬКО: имя компонента, путь файла и 1 предложение про раскладку.
`

const SECTIONS = [
  {
    name: 'Diagnosis',
    spec: `data: '../data/diagnosis.ts' (экспорт: diagnosisLead: string; diagnosis: {title,body,tone:'pressure'|'edge'|'strength'}[]).
<Section id="diagnosis">, SectionHeader index="02" kicker="диагноз · где мы" title="Где мы и что изменилось" intro={diagnosisLead}.
Рендер: сетка карточек .card (grid-cols-1 sm:grid-cols-2 lg:grid-cols-3, gap) через Stagger/StaggerItem.
Карточка: h3 title + p body (text-ink-soft). Маркер тона через borderLeft inline-style + маленький .chip-лейбл сверху:
 'pressure' → borderLeft 3px var(--clay), лейбл "давление" text-clay-deep;
 'strength' → borderLeft 3px var(--care), лейбл "опора" text-care-deep;
 'edge'     → borderLeft 3px var(--line), лейбл "расклад" text-ink-soft.
Component name: Diagnosis.`,
  },
  {
    name: 'NorthStar',
    spec: `data: '../data/northstar.ts' (экспорт: northStar {metric,definition,not,why}; equationFactors {symbol,note}[]; equationGate {label,note}; equationMultiplier {label,note}; equationLine: string).
<Section id="northstar">, SectionHeader index="03" kicker="north star + уравнение" title="Северная звезда — активные клиенты в терапии".
Блок 1 (North Star): крупно northStar.metric (font-display, ~text-3xl), под ним .chip с .data-mono = northStar.definition;
 northStar.not ("не регистрации") как тихая пометка text-ink-soft (можно зачёркнуто line-through на слове «регистрации» — деликатно); затем northStar.why абзацем.
Блок 2 (Уравнение, визуально): сначала equationLine моноширинно (.data-mono, крупновато, может переноситься, в .card bg-surface).
 Затем визуальная раскладка множителей: 4 карточки equationFactors (symbol semibold + note text-ink-soft) разделённые знаком × (.data-mono, text-ink-soft),
 потом × Gate (equationGate: карточка с blue-акцентом — Доверие ГЕЙТИТ) × Multiplier (equationMultiplier: карточка с care-акцентом — Исход МНОЖИТ).
 Подчеркни смысл: Доверие — гейт (без него множители не запускаются), Исход — главный множитель. На мобайле — вертикальный стек, × между.
Component name: NorthStar.`,
  },
  {
    name: 'Bets',
    spec: `data: '../data/bets.ts' (экспорт: bets: {index,title,claim,body,tint:LoopKey,loops:LoopKey[]}[]; тип Bet, import type {LoopKey} from '../data/loops').
<Section id="bets">, SectionHeader index="04" kicker="три ставки" title="Три ставки роста".
Локальная карта тинтов: const tintVar: Record<LoopKey,string> = {trust:'var(--loop-trust)',ugc:'var(--loop-ugc)',supply:'var(--loop-supply)',outcome:'var(--loop-outcome)',referral:'var(--loop-referral)'}.
Рендер: 3 карточки .card (grid lg:grid-cols-3, gap) через Stagger. Каждая: borderLeft 3px tintVar[bet.tint];
 .chip с bet.index (моно); h3 bet.title; bet.claim как выделенный лид (font-medium text-ink, ~text-lg); bet.body (text-ink-soft).
Component name: Bets.`,
  },
  {
    name: 'ModulesDone',
    spec: `data: '../data/modules.ts' (экспорт: modules: {index,title,kind:'funnel'|'enablement'|'core',role,does,loops:LoopKey[]}[]; import type {LoopKey} from '../data/loops').
<Section id="modules">, SectionHeader index="06" kicker="что мы уже сделали" title="Модули, привязанные к ставкам и петлям" intro="Стратегия уже исполняется: вот что собрано и как ложится в ставки и петли.".
Локальная карта тинтов петель (как в Bets) для маленьких цветных точек loops.
Рендер: сетка карточек .card (grid sm:grid-cols-2 lg:grid-cols-3) через Stagger. Каждая:
 крупный module.index (.data-mono, text-ink-soft) + бейдж kind (.chip: core → border-blue/40 text-blue-deep; enablement → нейтральный; funnel → нейтральный surface);
 h3 module.title; module.role (.data-mono, text-blue-deep, мелко); module.does (text-ink-soft);
 ряд маленьких цветных точек по module.loops (span h-2 w-2 rounded-full, background tintVar[loop]) c aria-hidden, если loops непустой.
Component name: ModulesDone.`,
  },
  {
    name: 'Directions',
    spec: `data: '../data/directions.ts' (экспорт: directions: {letter,title,body,bet}[]).
<Section id="directions">, SectionHeader index="07" kicker="что ещё можно" title="Горизонт: восемь направлений" intro="Куда расширяем стратегию — направления A–H. Это горизонт гипотез, а не обещанные релизы.".
Рендер: сетка карточек .card (grid sm:grid-cols-2 lg:grid-cols-4, gap) через Stagger. Каждая:
 крупная letter (font-display, text-ink-soft/70, ~text-3xl); h3 title; body (text-ink-soft, мельче); внизу .chip с d.bet (моно, text-ink-soft).
Component name: Directions.`,
  },
  {
    name: 'Method',
    spec: `КЛЮЧЕВАЯ СЕКЦИЯ. data: '../data/method.ts' (экспорт: methodIntro: string; method: MethodStep[]; тип MethodStep {n,key,title,kicker,body,example, sources?:string[], template?:string, tags?:string[], backlog?:{label,i,c,e}[], experimentTypes?:string[], guardrails?:string[]}).
<Section id="method">, SectionHeader index="08" kicker="метод · как мы крутим рост" title="Шесть шагов цикла — каждый с примером" intro={methodIntro}.
Рендер 6 шагов как вертикальный нумерованный поток (это ЦИКЛ, не лестница). Каждый шаг — карточка .card p-6/7, Reveal по очереди:
 шапка: крупный номер 0{n} (.data-mono text-blue-deep) + .eyebrow kicker + h3 title; затем body (text-ink-soft).
 Доп-блоки по наличию полей:
  - sources (шаг 1): подзаголовок .eyebrow "источники" + список строк (маркированный, мелкий).
  - template (шаг 2): блок bg-surface-2 rounded p-4 c .eyebrow "шаблон гипотезы" и текстом template в .data-mono (читаемо, перенос строк ок); tags — ряд .chip ниже c .eyebrow "теги".
  - backlog (шаг 3): мини ICE-таблица: для каждой строки label + три моно-ячейки I/C/E (например "I 9 · C 8 · E 8" в .data-mono). Подзаголовок .eyebrow "бэклог · ICE 1–10".
  - experimentTypes (шаг 4): ряд .chip; guardrails (шаг 4): список под .eyebrow "гард-рейлы" (с лёгким care/clay-акцентом маркеров).
 ПРИМЕР (поле example, есть у всех шагов): вложенный блок, визуально отличный — border-left 3px var(--care), bg-paper/60, p-4, с .eyebrow-лейблом "пример Ясно" (text-care-deep) и текстом example. Реализуй пример как РАСКРЫВАЮЩИЙСЯ по тапу (brief: «примеры раскрываются по тапу»): <button> с aria-expanded, по клику тогглит видимость примера; используй AnimatePresence + motion.div initial/animate/exit height для плавного раскрытия; при useReducedMotion — без height-анимации, просто показ/скрытие. По умолчанию первый шаг раскрыт, остальные свёрнуты (состояние — useState с множеством открытых индексов или индекс). Кнопка показывает "пример Ясно" + значок ⌄/стрелка.
В конце секции — тихая пометка: цикл замыкается, шаг 6 кормит шаг 1 (маленький текст с ↻, text-ink-soft).
Component name: Method.`,
  },
  {
    name: 'Impact',
    spec: `data: '../data/impact.ts' (экспорт: impactItems: {stat,unit?,label,body}[]; impactDisclaimer: string).
<Section id="impact">, SectionHeader index="09" kicker="влияние на эффективность" title="Что меняется в эффективности" intro="Ниже — ожидаемый эффект механизма, помеченный как иллюстрация, а не факт.".
Рендер: сетка 4 карточек .card (grid sm:grid-cols-2 lg:grid-cols-4) через Stagger. Каждая:
 крупный stat (font-display, ~text-3xl/4xl, text-ink) + опц. unit рядом мелко (.data-mono text-ink-soft); label (font-medium); body (text-ink-soft, мельче).
 stat может быть символом (×4–6, ↑, «следствие») — рендери как есть.
Под сеткой — ЗАМЕТНАЯ плашка-дисклеймер impactDisclaimer: .card или aside с .chip-лейблом "ОЖИДАЕМЫЙ / ИЛЛЮСТРАТИВНЫЙ ЭФФЕКТ" (text-clay-deep), текст text-ink-soft. Дисклеймер обязателен и должен бросаться в глаза.
Component name: Impact.`,
  },
  {
    name: 'Engine',
    spec: `data: '../data/engine.ts' (экспорт: engineStack: string; engineIntro: string; pipeline: {n,title,body,example?}[]; engineHonest: {title,body}).
<Section id="engine">, SectionHeader index="10" kicker="инсайт-движок · вайб-кодинг" title="Инсайт-движок: метод, собранный вживую" intro={engineIntro}.
Под заголовком — .chip с .data-mono = engineStack ("Claude Code / Cursor + Claude API + n8n-оркестрация").
Рендер pipeline (8 шагов) как ПОТОК-ЛЕНТА слева-направо: связанная последовательность из 8 нумерованных карточек со стрелками между ними.
 На десктопе — сетка lg:grid-cols-4 (две строки по 4), на мобайле — стек 1 колонка. Каждая карточка: номер 0{n} (.data-mono text-blue-deep) + h3/h4 title (мелкий) + body (text-ink-soft, мелко); если есть example — вложенная пометка bg-surface-2 p-3 rounded c .eyebrow "пример" и текстом (мелко).
 «Текущая лента»: используй Stagger для появления по очереди (поток). Можно тонкий направленный акцент (стрелки ArrowRight между шагами, text-ink-soft/40, aria-hidden). НЕ делай второй герой, без агрессивной анимации.
Затем ЧЕСТНАЯ плашка engineHonest: выделенный блок .card с borderLeft 3px var(--blue), .eyebrow-лейбл = engineHonest.title ("Честно про «пачками»") и текст engineHonest.body. Подчеркни: сотни — это пред-скрин и бэктест, вживую только приоритетные (бандиты/sequential). human-in-the-loop (шаг 8) должен присутствовать в ленте.
Component name: Engine.`,
  },
  {
    name: 'Backlog',
    spec: `data: '../data/experiments.ts' (экспорт: backlog: {id,title,i,c,e,link,loops}[] где i/c/e: 'выс'|'сред'|'низ'; roadmap: {index,title,items:string[]}[]; типы Grade, Hypothesis, Phase).
<Section id="backlog">, SectionHeader index="11" kicker="бэклог гипотез + роадмап" title="Что проверяем и в каком порядке".
Часть 1 — бэклог H1–H8. Хелпер для пилюли грейда: 'выс' → text/border care-deep; 'сред' → нейтральный ink-soft; 'низ' → clay-deep (приглушённо). Рендери I/C/E как маленькие пилюли с буквой+значением (моно).
 Desktop (sm+): таблица: колонки id | гипотеза | I | C | E | петля/ставка(link). id и link — .data-mono. Заголовки колонок — .eyebrow. Строки разделены border-line.
 Mobile (<sm): вместо таблицы — карточки .card: id+title сверху, ряд пилюль I/C/E, link снизу. (сделай адаптив: таблицу скрыть на мобайле hidden sm:block, карточки show sm:hidden — или одна адаптивная раскладка).
Часть 2 — роадмап: 3 карточки .card (grid lg:grid-cols-3) через Stagger. Каждая: .chip phase.index; h3 phase.title; маркированный список items.
 Акценты: Фаза 1 — blue (borderTop/левый акцент var(--blue)); Фаза 2 — нейтральный; Фаза 3 — care (горизонт).
Component name: Backlog.`,
  },
  {
    name: 'Metrics',
    spec: `data: '../data/metrics.ts' (экспорт: northStarMetric {label,metric,definition}; metricGroups: {key,label,items:string[],tone:'blue'|'care'|'neutral'}[]; antiMetrics: string[]; metricsNote: string).
<Section id="metrics">, SectionHeader index="12" kicker="метрики · outcome-based" title="Дерево метрик и anti-metrics" intro={metricsNote}.
Сверху — North Star крупно: .eyebrow = northStarMetric.label ("Северная звезда"), крупно northStarMetric.metric (font-display), .chip с .data-mono = northStarMetric.definition. Выдели карточкой с blue-акцентом.
Затем metricGroups как дерево/сетка карточек (grid sm:grid-cols-2 lg:grid-cols-3) через Stagger. Каждая: h3 group.label; маркированный список items (.data-mono для чисел/метрик уместно).
 Тон-акцент borderLeft: tone 'blue' → var(--blue); 'care' → var(--care); 'neutral' → var(--line). Группа revenue (tone neutral, key 'revenue') — пометь, что это следствие.
Внизу — ЧЁТКО ОТДЕЛЁННЫЙ блок anti-metrics: aside/card с .eyebrow "не оптимизируем" (text-clay-deep), antiMetrics как ряд .chip с line-through и приглушённым text-ink-soft.
Component name: Metrics.`,
  },
]

phase('Sections')
log(`Собираю ${SECTIONS.length} секций параллельно по бренд-контракту…`)

const results = await parallel(
  SECTIONS.map((s) => () =>
    agent(
      `${CONTRACT}\n\n=== ЗАДАЧА: секция ${s.name} ===\n${s.spec}\n\nСоздай файл по абсолютному пути (Windows): ${DIR}/${s.name}.tsx`,
      { label: s.name, phase: 'Sections' },
    ),
  ),
)

return SECTIONS.map((s, i) => ({ name: s.name, ok: Boolean(results[i]), note: results[i] }))
