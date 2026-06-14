// Геометрия кругового маховика — общая для героя и ядра.
// 5 петель равномерно по кольцу (пентагон вершиной вверх), стрелки по часовой:
// каждая петля питает следующую. Геометрия намеренно круговая — отлична от
// воронки (хаб Growth OS) и пути-змейки (CRM): три сайта — три сигнатуры.

export const VIEW = { w: 480, h: 480 }
export const CENTER = { x: 240, y: 240 }
export const RING_R = 168
export const HUB_R = 80

export type Pt = { x: number; y: number }

export const N = 5
const START = -90 // первая петля — сверху
const STEP = 360 / N
const GAP = 17 // угловой зазор у узла, чтобы дуга не упиралась в кружок

export function polar(angleDeg: number, r: number): Pt {
  const a = (angleDeg * Math.PI) / 180
  return { x: CENTER.x + r * Math.cos(a), y: CENTER.y + r * Math.sin(a) }
}

// Углы 5 узлов, по часовой от верха.
export const nodeAngles: number[] = Array.from({ length: N }, (_, i) => START + i * STEP)
export const nodePoints: Pt[] = nodeAngles.map((a) => polar(a, RING_R))

// Дуга-связка от узла i к узлу i+1 вдоль кольца (по часовой). 40° < 180° → малая дуга.
export function connectorPath(i: number): string {
  const s = polar(nodeAngles[i] + GAP, RING_R)
  const e = polar(nodeAngles[i] + STEP - GAP, RING_R)
  return `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} A ${RING_R} ${RING_R} 0 0 1 ${e.x.toFixed(1)} ${e.y.toFixed(1)}`
}

// Наконечник стрелки в конце дуги: точка касания + угол касательной (по часовой = θ+90°).
export function arrowHead(i: number): { tip: Pt; angle: number } {
  const aEnd = nodeAngles[i] + STEP - GAP
  return { tip: polar(aEnd, RING_R), angle: aEnd + 90 }
}

// % координаты узлов — для HTML-оверлея (фокусируемые кнопки).
export const nodePercents = nodePoints.map((p) => ({
  left: (p.x / VIEW.w) * 100,
  top: (p.y / VIEW.h) * 100,
}))

// Якоря подписей — чуть за кольцом, плюс сторона выравнивания текста.
export const labelAnchors = nodeAngles.map((a) => {
  const p = polar(a, RING_R + 30)
  const cos = Math.cos((a * Math.PI) / 180)
  const side: 'left' | 'center' | 'right' =
    Math.abs(cos) < 0.25 ? 'center' : cos > 0 ? 'left' : 'right'
  return { left: (p.x / VIEW.w) * 100, top: (p.y / VIEW.h) * 100, side }
})
