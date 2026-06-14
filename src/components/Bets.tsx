import Section from './Section'
import { SectionHeader } from './SectionHeader'
import { Stagger, StaggerItem } from './Reveal'
import { bets } from '../data/bets'
import { loopTints } from '../data/loops'

export default function Bets() {
  return (
    <Section id="bets">
      <SectionHeader
        index="04"
        kicker="три ставки"
        title="Три ставки роста"
        intro="Три направления, на которых мы делаем ставку. Первые две питают петли маховика, третья расширяет саму категорию."
      />
      <Stagger className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
        {bets.map((b) => (
          <StaggerItem key={b.index} className="h-full">
            <div
              className="card h-full p-6 sm:p-7"
              style={{ borderLeft: `3px solid ${loopTints[b.tint]}` }}
            >
              <span className="chip data-mono">{b.index}</span>
              <h3 className="mt-4 text-xl font-semibold text-ink">{b.title}</h3>
              <p className="mt-2 text-[1.05rem] font-medium leading-snug text-ink">{b.claim}</p>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-soft">{b.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
