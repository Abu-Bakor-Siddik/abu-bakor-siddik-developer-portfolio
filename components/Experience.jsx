import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import { ChevronRight } from 'lucide-react'

export default function Experience({ data }) {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've been building"
          description="Roles where I've led technical work and helped teams ship and maintain the web."
        />

        <div className="relative">
          {/* timeline rail */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-border sm:left-5" aria-hidden="true" />

          <ol className="space-y-8">
            {data.map((job, i) => (
              <Reveal as="li" key={`${job.company}-${i}`} delay={i * 0.05} className="relative pl-12 sm:pl-16">
                <span className="absolute left-4 top-1.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center sm:left-5">
                  <span className="h-3 w-3 rounded-full border-2 border-primary bg-background" />
                </span>

                <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold">{job.role}</h3>
                      <p className="text-sm text-primary">{job.company}</p>
                    </div>
                    <div className="text-right text-xs text-muted-foreground">
                      <p className="font-mono">{job.period}</p>
                      <p>{job.location}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {job.summary}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-sm text-foreground/85">
                        <ChevronRight size={16} className="mt-0.5 shrink-0 text-primary" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
