import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { northStarMetric, metricGroups, antiMetrics, metricsNote, type MetricGroup } from '../data/metrics'

const toneBorder: Record<MetricGroup['tone'], string> = {
  blue: 'var(--blue)',
  care: 'var(--care)',
  neutral: 'var(--line)',
}

export default function Metrics() {
  return (
    <Section id="metrics">
      <SectionHeader
        index="12"
        kicker="метрики · outcome-based"
        title="Дерево метрик и anti-metrics"
        intro={metricsNote}
      />

      {/* North Star */}
      <Reveal className="mt-10 lg:mt-14">
        <div className="card p-6 sm:p-7" style={{ borderLeft: '3px solid var(--blue)' }}>
          <p className="eyebrow text-blue-deep">{northStarMetric.label}</p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
            {northStarMetric.metric}
          </p>
          <div className="mt-3">
            <span className="chip data-mono">{northStarMetric.definition}</span>
          </div>
        </div>
      </Reveal>

      {/* Дерево групп */}
      <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metricGroups.map((g) => (
          <StaggerItem key={g.key} className="h-full">
            <div className="card h-full p-5" style={{ borderLeft: `3px solid ${toneBorder[g.tone]}` }}>
              <h3 className="text-base font-semibold text-ink">{g.label}</h3>
              <ul className="mt-2 space-y-1 text-[0.9rem] text-ink-soft">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span className="text-ink-soft/40">·</span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Anti-metrics */}
      <Reveal className="mt-6">
        <aside className="card p-5" style={{ borderLeft: '3px solid var(--clay)' }}>
          <p className="eyebrow !text-[0.6rem] mb-3 text-clay-deep">не оптимизируем</p>
          <div className="flex flex-wrap gap-2">
            {antiMetrics.map((a) => (
              <span key={a} className="chip text-ink-soft line-through">
                {a}
              </span>
            ))}
          </div>
        </aside>
      </Reveal>
    </Section>
  )
}
