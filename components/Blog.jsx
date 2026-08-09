import Image from 'next/image'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import { ArrowUpRight, CalendarDays } from 'lucide-react'

function formatDate(value) {
  try {
    return new Date(value).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch (e) {
    return value
  }
}

export default function Blog({ data }) {
  return (
    <section id="blog" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Writing"
          title="From the blog"
          description="Thoughts on building software in the age of AI."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.08}>
              <a
                href={post.url}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="rounded-md bg-primary/10 px-2 py-1 font-medium text-primary">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={13} />
                      {formatDate(post.date)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-balance text-lg font-semibold leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Read article
                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
