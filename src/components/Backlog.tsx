import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { backlog, roadmap, type Grade } from '../data/experiments'

const gradeCls: Record<Grade, string> = {
  выс: 'text-care-deep',
  сред: 'text-ink-soft',
  низ: 'text-clay-deep',
}

function Grades({ i, c, e }: { i: Grade; c: Grade; e: Grade }) {
  const cells: [string, Grade][] = [
    ['I', i],
    ['C', c],
    ['E', e],
  ]
  return (
    <span className="inline-flex gap-1.5">
      {cells.map(([k, v]) => (
        <span
          key={k}
          className={`data-mono rounded-full border border-line px-2 py-0.5 text-[0.7rem] ${gradeCls[v]}`}
        >
          {k} {v}
        </span>
      ))}
    </span>
  )
}

export default function Backlog() {
  return (
    <Section id="backlog">
      <SectionHeader
        index="11"
        kicker="бэклог гипотез + роадмап"
        title="Что проверяем и в каком порядке"
      />

      <Reveal className="mt-10 lg:mt-14">
        {/* Таблица — на sm+ */}
        <div className="hidden overflow-hidden rounded-card border border-line sm:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-surface">
                <th className="eyebrow !text-[0.58rem] px-4 py-3">id</th>
                <th className="eyebrow !text-[0.58rem] px-4 py-3">гипотеза</th>
                <th className="eyebrow !text-[0.58rem] px-4 py-3">ICE</th>
                <th className="eyebrow !text-[0.58rem] px-4 py-3">петля / ставка</th>
              </tr>
            </thead>
            <tbody>
              {backlog.map((h) => (
                <tr key={h.id} className="border-t border-line align-middle">
                  <td className="data-mono px-4 py-3 text-sm text-blue-deep">{h.id}</td>
                  <td className="px-4 py-3 text-[0.94rem] text-ink">{h.title}</td>
                  <td className="px-4 py-3">
                    <Grades i={h.i} c={h.c} e={h.e} />
                  </td>
                  <td className="data-mono px-4 py-3 text-xs text-ink-soft">{h.link}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Карточки — на мобайле */}
        <div className="space-y-3 sm:hidden">
          {backlog.map((h) => (
            <div key={h.id} className="card p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="data-mono text-sm text-blue-deep">{h.id}</span>
                <span className="data-mono text-xs text-ink-soft">{h.link}</span>
              </div>
              <p className="mt-1 text-[0.94rem] text-ink">{h.title}</p>
              <div className="mt-2">
                <Grades i={h.i} c={h.c} e={h.e} />
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Роадмап */}
      <Stagger className="mt-8 grid gap-4 lg:grid-cols-3">
        {roadmap.map((p, idx) => {
          const accent = idx === 0 ? 'var(--blue)' : idx === 2 ? 'var(--care)' : 'var(--line)'
          return (
            <StaggerItem key={p.index} className="h-full">
              <div className="card h-full p-6" style={{ borderTop: `3px solid ${accent}` }}>
                <span className="chip data-mono">{p.index}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{p.title}</h3>
                <ul className="mt-3 space-y-1.5 text-[0.92rem] text-ink-soft">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="text-ink-soft/40">·</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
