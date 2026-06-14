import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { impactItems, impactLead, impactDisclaimer } from '../data/impact'

export default function Impact() {
  return (
    <Section id="impact">
      <SectionHeader
        index="09"
        kicker="влияние на эффективность"
        title="Что меняется в эффективности"
      />

      {/* Иллюстративная рамка — НАД цифрами, чтобы они не читались как факт */}
      <Reveal className="mt-8 lg:mt-10">
        <div className="card p-5 sm:p-6" style={{ borderLeft: '3px solid var(--clay)' }}>
          <p className="eyebrow-sm mb-2 text-clay-deep">ожидаемый / иллюстративный эффект</p>
          <p className="text-[0.98rem] leading-relaxed text-ink">{impactLead}</p>
        </div>
      </Reveal>

      <Stagger className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {impactItems.map((it) => (
          <StaggerItem key={it.label} className="h-full">
            <div className="card h-full p-6">
              <p className="font-display text-4xl font-semibold leading-none text-ink">
                {it.stat}
                {it.unit && (
                  <span className="data-mono ml-1 align-middle text-sm font-normal text-ink-soft">
                    {it.unit}
                  </span>
                )}
              </p>
              <p className="mt-4 font-medium text-ink">{it.label}</p>
              <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-soft">{it.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-5">
        <p className="max-w-3xl text-sm leading-relaxed text-ink-soft">{impactDisclaimer}</p>
      </Reveal>
    </Section>
  )
}
