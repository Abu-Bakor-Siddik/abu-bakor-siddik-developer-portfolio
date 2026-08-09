import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import { Icon } from '@/components/icons'
 
export default function About({ data }) {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="About" title={data.title} />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              {data.description}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {data.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon name={h.icon} size={20} />
                  </span>
                  <p className="mt-4 text-sm font-semibold">{h.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
