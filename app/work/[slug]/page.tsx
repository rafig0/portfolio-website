import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CaseSection } from '@/components/case-study/case-sections'
import { GithubIcon } from '@/components/journal/brand-icons'
import { GhostNumeral } from '@/components/journal/devices'
import { PlateMini } from '@/components/journal/plate-mini'
import { caseStudyLabels, projects } from '@/data/content'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return { title: project.title, description: project.description }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-10">
      <Link href="/work" className="group inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.14em] text-cedar">
        <ArrowLeft size={16} strokeWidth={1.5} aria-hidden className="transition-transform group-hover:-translate-x-1" />
        <span className="link-underline-grow">{caseStudyLabels.back}</span>
      </Link>

      <header data-waypoint="00" className="relative grid gap-8 pb-8 pt-8 md:pt-10 lg:grid-cols-12 lg:gap-8">
        <GhostNumeral className="-top-6 right-0 text-[10rem] md:text-[18rem]">{project.number}</GhostNumeral>
        <div className="relative flex flex-col gap-5 lg:col-span-9">
          <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>Project {Number(project.number)}</span>
            <span aria-hidden="true" className="h-3 w-px bg-forest/40" />
            <span>{project.categoryLabel}</span>
            {project.dates && (
              <>
                <span aria-hidden="true" className="h-3 w-px bg-forest/40" />
                <span>{project.dates}</span>
              </>
            )}
          </p>
          <h1 className="text-balance font-serif text-5xl leading-[1.02] text-cedar md:text-7xl">{project.title}</h1>
          {project.summary.map((p) => (
            <p key={p} className="max-w-3xl text-pretty text-xl leading-relaxed text-ink md:text-[1.375rem]">
              {p}
            </p>
          ))}
          {project.resultChips && (
            <div className="flex flex-col items-start gap-2">
              <ul className="flex flex-wrap gap-2">
                {project.resultChips.map((chip) => (
                  <li key={chip} className="border border-forest/45 px-2.5 py-1.5 font-mono text-sm text-forest">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <dl className="relative grid gap-6 border-t border-cedar/40 pt-6 sm:grid-cols-3 lg:col-span-12">
          {project.role && (
            <div className="flex flex-col gap-3">
              <dt className="label-mono text-base">{caseStudyLabels.role}</dt>
              <dd className="text-base text-cedar">{project.role}</dd>
            </div>
          )}
          <div className="flex flex-col gap-3">
            <dt className="label-mono text-base">{caseStudyLabels.stack}</dt>
            <dd className="font-mono text-base leading-relaxed text-cedar">{project.stack.join(' / ')}</dd>
          </div>
          {project.github && (
            <div className="flex flex-col gap-3">
              <dt className="label-mono text-base">Source</dt>
              <dd>
                <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-base text-cedar">
                  <GithubIcon size={16} />
                  <span className="link-underline">{caseStudyLabels.github}</span>
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      <div>
        {project.sections.map((section, i) => (
          <CaseSection key={i} section={section} index={i} />
        ))}
      </div>

      <Link
        href={`/work/${next.slug}`}
        data-waypoint={String(project.sections.length + 1).padStart(2, '0')}
        className="group relative mt-8 grid gap-4 overflow-hidden border-t border-cedar/40 py-8 md:grid-cols-12 md:items-center"
      >
        <GhostNumeral className="right-0 top-1/2 -translate-y-1/2 text-[8rem] group-hover:opacity-[0.13] md:text-[12rem]">
          {next.number}
        </GhostNumeral>
        <div className="relative flex flex-col gap-3 md:col-span-8">
          <span className="label-mono">
            {caseStudyLabels.next} / Project {Number(next.number)}
          </span>
          <span className="flex items-center gap-4 font-serif text-3xl text-cedar md:text-5xl">
            <span className="link-underline-grow">{next.title}</span>
            <ArrowRight size={28} strokeWidth={1.25} aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1.5" />
          </span>
        </div>
        <PlateMini slug={next.slug} className="relative hidden h-24 w-32 md:col-span-3 md:col-start-10 md:block" />
      </Link>
    </article>
  )
}
