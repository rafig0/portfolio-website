import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { Project } from '@/data/content'
import { GhostNumeral } from './devices'
import { PlateMini } from './plate-mini'

export function WorkRow({ project }: { project: Project }) {
  return (
    <li className="border-t border-paper-border last:border-b">
      <Link
        href={`/work/${project.slug}`}
        className="group relative grid items-center gap-5 py-8 md:grid-cols-12 md:gap-8 md:py-10"
      >
        <GhostNumeral
          className={cn(
            'top-1/2 -translate-y-1/2 text-[8rem] group-hover:opacity-[0.13] group-focus-visible:opacity-[0.13] right-0 group-hover:translate-x-3 md:left-[-1%] md:right-auto md:text-[13rem]',
          )}
        >
          {project.number}
        </GhostNumeral>

        <div
          className={cn(
            'relative flex flex-col gap-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0 md:col-span-8 md:col-start-2',
          )}
        >
          <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>Project {Number(project.number)}</span>
            <span aria-hidden="true" className="h-3 w-px bg-forest/40" />
            <span>{project.category}</span>
          </p>
          <h3 className="font-serif text-3xl leading-[1.05] text-cedar text-balance md:text-[2.75rem]">
            <span className="link-underline-grow">{project.title}</span>
          </h3>
          <p className="max-w-xl text-pretty text-xl leading-relaxed text-ink">{project.description}</p>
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
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px] text-forest">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <span className="flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.14em] text-cedar">
              View project
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0"
              />
            </span>
          </div>
        </div>

        <div
          className={cn(
            'relative hidden md:col-span-3 md:row-start-1 md:col-start-10 md:block',
          )}
        >
          <PlateMini
            slug={project.slug}
            className="mx-auto h-24 w-32 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        </div>
      </Link>
    </li>
  )
}
