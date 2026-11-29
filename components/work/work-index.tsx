'use client'

import { useState } from 'react'
import { SegmentedControl } from '@/components/figures/segmented-control'
import { WorkRow } from '@/components/journal/work-row'
import { projects, workIndex } from '@/data/content'

type Filter = (typeof workIndex.filters)[number]
const options = workIndex.filters.map((f) => ({ key: f, label: f }))

export function WorkIndex() {
  const [filter, setFilter] = useState<Filter>('All')
  const visible = projects.filter((p) => filter === 'All' || p.category === filter)

  return (
    <div className="flex flex-col gap-10">
      <SegmentedControl label="Filter plates by category" options={options} value={filter} onChange={setFilter} />
      <p className="sr-only" aria-live="polite">
        {visible.length} plates shown
      </p>
      {visible.length > 0 ? (
        <ol>
          {visible.map((project) => (
            <WorkRow key={project.slug} project={project} index={projects.indexOf(project)} />
          ))}
        </ol>
      ) : (
        <p className="font-mono text-sm text-forest">{workIndex.empty}</p>
      )}
    </div>
  )
}
