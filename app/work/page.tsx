import type { Metadata } from 'next'
import { Fern } from '@/components/journal/botanicals'
import { SectionLabel } from '@/components/journal/devices'
import { WorkIndex } from '@/components/work/work-index'
import { workIndex } from '@/data/content'

export const metadata: Metadata = {
  title: 'Work',
  description: workIndex.intro,
}

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 md:px-10 md:pt-16">
      <header data-waypoint="00" className="mb-10 grid gap-8 md:grid-cols-12 md:items-end">
        <div className="flex flex-col gap-6 md:col-span-9">
          <SectionLabel label={workIndex.label} />
          <h1 className="font-serif text-5xl leading-none text-cedar md:text-7xl">{workIndex.heading}</h1>
          <p className="max-w-xl text-pretty text-xl leading-relaxed text-ink md:text-[1.375rem]">{workIndex.intro}</p>
        </div>
        <div className="hidden justify-end md:col-span-3 md:flex">
          <Fern className="h-44 w-24 rotate-12 text-forest/80" seed={31} fronds={13} />
        </div>
      </header>

      <section data-waypoint="01" aria-label="Projects">
        <WorkIndex />
      </section>

      <p data-waypoint="02" className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-[13px] text-forest">
        <span className="uppercase tracking-[0.14em]">{workIndex.alsoLabel}</span>
        {workIndex.also.map((repo) => (
          <a key={repo.href} href={repo.href} target="_blank" rel="noreferrer" className="link-underline-grow text-cedar">
            {repo.label}
          </a>
        ))}
      </p>
    </div>
  )
}
