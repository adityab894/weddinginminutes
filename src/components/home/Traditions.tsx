'use client'
import { Arrow } from '@/components/ui/Icons'
import { useState } from 'react'
import { traditions } from '@/data/traditions'
export function Traditions() {
  const [region, choose] = useState('All')
  return (
    <>
      <div className="filters">
        {['All', 'North', 'South', 'East', 'West', 'Across India'].map((r) => (
          <button key={r} aria-pressed={region === r} onClick={() => choose(r)}>
            {r}
          </button>
        ))}
      </div>
      {traditions.map(
        ({ title, region: r, slug }) =>
          (region === 'All' || region === r || r === 'Across India') && (
            <a key={title} className="row" href={'/india/' + slug}>
              {title}
              <Arrow />
            </a>
          ),
      )}
    </>
  )
}
