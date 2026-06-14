import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { loops, loopTints, type LoopKey } from '../data/loops'
import { soft, viewportOnce } from '../lib/motion'
import {
  VIEW,
  CENTER,
  RING_R,
  HUB_R,
  N,
  polar,
  nodePoints,
  nodePercents,
  labelAnchors,
  connectorPath,
  arrowHead,
} from '../lib/flywheelGeometry'

type Props = {
  active: LoopKey | null
  onHover?: (k: LoopKey | null) => void
  onSelect?: (k: LoopKey) => void
  /** когда раскручивается: на маунте (герой) или при появлении (ядро) */
  spin?: 'mount' | 'inView'
  compact?: boolean
  showLabels?: boolean
}

const connectorsParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
}
const connectorDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.85, ease: soft } },
}
const nodesParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}
const nodePop: Variants = {
  hidden: { scale: 0.2, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { duration: 0.45, ease: soft } },
}
const arrowFade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: soft, delay: 0.55 } },
}

// Дуга для вращающегося «сполоха» импульса — короткий сегмент у верха.
const sweepStart = polar(-128, RING_R)
const sweepEnd = polar(-52, RING_R)
const sweepPath = `M ${sweepStart.x.toFixed(1)} ${sweepStart.y.toFixed(1)} A ${RING_R} ${RING_R} 0 0 1 ${sweepEnd.x.toFixed(1)} ${sweepEnd.y.toFixed(1)}`

export default function Flywheel({
  active,
  onHover,
  onSelect,
  spin = 'inView',
  compact = false,
  showLabels = false,
}: Props) {
  const reduce = useReducedMotion()
  const baseR = compact ? 9 : 11
  const arrowS = compact ? 0.85 : 1

  // Один триггер для дорожек и узлов: маунт (герой) или появление в зоне (ядро).
  const anim = reduce
    ? { animate: 'show' as const }
    : spin === 'mount'
      ? { initial: 'hidden' as const, animate: 'show' as const }
      : { initial: 'hidden' as const, whileInView: 'show' as const, viewport: viewportOnce }

  return (
    <div className="relative w-full" style={{ aspectRatio: '1 / 1' }}>
      <svg
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        className="absolute inset-0 h-full w-full overflow-visible"
        role="presentation"
      >
        <defs>
          <linearGradient id="fw-sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--blue)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--blue)" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Базовое кольцо — тихий контур маховика */}
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={RING_R}
          fill="none"
          stroke="var(--ink)"
          strokeOpacity={0.1}
          strokeWidth={compact ? 1.5 : 2}
        />

        {/* Вращающийся сполох импульса — «маховик крутится». Гасится reduced-motion. */}
        {!reduce && (
          <motion.g
            style={{ transformBox: 'view-box', transformOrigin: 'center' }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 26, ease: 'linear' }}
          >
            <path
              d={sweepPath}
              fill="none"
              stroke="url(#fw-sweep)"
              strokeWidth={compact ? 2.5 : 3.5}
              strokeLinecap="round"
            />
          </motion.g>
        )}

        {/* Связки между петлями — рисуются по часовой на загрузке/появлении */}
        <motion.g variants={reduce ? undefined : connectorsParent} {...(reduce ? {} : anim)}>
          {loops.map((loop, i) => {
            const tint = loopTints[loop.tint]
            const dim = active !== null && active !== loop.key
            const { tip, angle } = arrowHead(i)
            return (
              <g key={`c-${loop.key}`} style={{ opacity: dim ? 0.28 : 1, transition: 'opacity 0.3s' }}>
                <motion.path
                  d={connectorPath(i)}
                  fill="none"
                  stroke={tint}
                  strokeOpacity={0.55}
                  strokeWidth={compact ? 2 : 2.5}
                  strokeLinecap="round"
                  variants={reduce ? undefined : connectorDraw}
                />
                {/* наконечник по направлению вращения */}
                <motion.path
                  d="M -5 -4 L 5 0 L -5 4 Z"
                  fill={tint}
                  fillOpacity={0.7}
                  transform={`translate(${tip.x} ${tip.y}) rotate(${angle}) scale(${arrowS})`}
                  variants={reduce ? undefined : arrowFade}
                />
              </g>
            )
          })}
        </motion.g>

        {/* Узлы-петли */}
        <motion.g variants={reduce ? undefined : nodesParent} {...(reduce ? {} : anim)}>
          {loops.map((loop, i) => {
            const p = nodePoints[i]
            const tint = loopTints[loop.tint]
            const isActive = active === loop.key
            const dim = active !== null && !isActive
            const isOutcome = loop.key === 'outcome'
            return (
              <g
                key={`n-${loop.key}`}
                transform={`translate(${p.x} ${p.y})`}
                style={{ opacity: dim ? 0.32 : 1, transition: 'opacity 0.3s' }}
              >
                <motion.g
                  variants={reduce ? undefined : nodePop}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                >
                  {/* кольцо активного узла */}
                  <motion.circle
                    r={baseR + 6}
                    fill="none"
                    stroke={tint}
                    strokeWidth={1.75}
                    initial={false}
                    animate={{ opacity: isActive ? 0.9 : 0, scale: isActive ? 1 : 0.6 }}
                    transition={{ duration: 0.3, ease: soft }}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  />
                  <circle r={baseR} fill={tint} />
                  {/* мягкая сердцевина — глубина */}
                  <circle r={baseR - 4} fill="var(--paper)" fillOpacity={0.34} />
                  {/* Исход — главный множитель: тихая отметка ✦ */}
                  {isOutcome && (
                    <text
                      y={-(baseR + 10)}
                      textAnchor="middle"
                      fill="var(--care-deep)"
                      fontSize={compact ? 12 : 14}
                    >
                      ✦
                    </text>
                  )}
                </motion.g>
              </g>
            )
          })}
        </motion.g>

        {/* Ядро-хаб */}
        <motion.circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={HUB_R}
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth={1.5}
          initial={reduce ? false : { scale: 0.7, opacity: 0 }}
          {...(reduce
            ? {}
            : spin === 'mount'
              ? { animate: { scale: 1, opacity: 1 } }
              : { whileInView: { scale: 1, opacity: 1 }, viewport: viewportOnce })}
          transition={{ duration: 0.6, ease: soft }}
          style={{ transformBox: 'view-box', transformOrigin: 'center' }}
        />
      </svg>

      {/* HTML-оверлей: ядро, фокусируемые кнопки, (опц.) подписи */}
      <div className="absolute inset-0">
        {/* Ядро-надпись */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
          style={{ width: `${(HUB_R * 2 * 0.92) / VIEW.w * 100}%` }}
        >
          <p className="eyebrow-xs text-ink-soft/70">ядро</p>
          <p
            className={`mt-1 font-display font-semibold leading-tight tracking-tight ${
              compact ? 'text-[0.95rem]' : 'text-[1.05rem] sm:text-lg'
            }`}
          >
            <span className="text-blue-deep">Доверие</span>
            <span className="px-1 text-ink-soft">×</span>
            <span className="text-care-deep">Исход</span>
          </p>
        </div>

        {/* Кнопки на узлах + подписи */}
        {loops.map((loop, i) => {
          const np = nodePercents[i]
          const la = labelAnchors[i]
          const isActive = active === loop.key
          // Невидимая зона нажатия ≥44px (тап-таргет), визуальный узел остаётся мелким.
          const hit = 44
          return (
            <div key={`o-${loop.key}`}>
              <button
                type="button"
                aria-label={`Петля ${loop.n}: ${loop.label}. ${loop.tagline}`}
                aria-pressed={isActive}
                onMouseEnter={() => onHover?.(loop.key)}
                onMouseLeave={() => onHover?.(null)}
                onFocus={() => onHover?.(loop.key)}
                onClick={() => onSelect?.(loop.key)}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ left: `${np.left}%`, top: `${np.top}%`, width: hit, height: hit }}
              />
              {showLabels && (
                <span
                  className={`pointer-events-none absolute w-[6.5rem] -translate-y-1/2 text-[0.74rem] leading-tight transition-colors ${
                    isActive ? 'font-semibold text-ink' : 'text-ink-soft'
                  } ${
                    la.side === 'right'
                      ? '-translate-x-full pr-1 text-right'
                      : la.side === 'left'
                        ? 'pl-1 text-left'
                        : '-translate-x-1/2 text-center'
                  }`}
                  style={{ left: `${la.left}%`, top: `${la.top}%` }}
                >
                  <span className="data-mono mr-1 opacity-55">{`0${loop.n}`}</span>
                  {loop.label}
                </span>
              )}
            </div>
          )
        })}
      </div>

      <span className="sr-only">
        Маховик роста: {N} петли — {loops.map((l) => l.label).join(', ')} — питают друг друга вокруг
        ядра «Доверие × Исход».
      </span>
    </div>
  )
}
