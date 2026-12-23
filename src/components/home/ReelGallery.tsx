'use client'
import { useState } from 'react'
import { imagePath } from '@/config/images'
import { moments } from '@/data/reels'
import { Arrow, Play } from '../ui/Icons'
import { Preview } from '../reels/ReelModal'
export function Gallery({ full = false }) {
  const [filter, setFilter] = useState('All')
  return (
    <section className="section" id="reels">
      <small className="eyebrow">Reel ideas</small>
      <div className="line">
        <h2>
          {full ? 'From family rituals' : 'The little moments'}{' '}
          <em>{full ? 'to dance trends.' : 'between the vows.'}</em>
        </h2>
        {!full && (
          <a className="inline" href="/stories">
            All reel ideas <Arrow />
          </a>
        )}
      </div>
      {full && (
        <div className="filters">
          {['All', 'Traditions', 'Trends', 'Candids'].map((x) => (
            <button key={x} aria-pressed={filter === x} onClick={() => setFilter(x)}>
              {x}
            </button>
          ))}
        </div>
      )}
      <div
        className="gallery"
        onPointerMove={(e) => {
          const card = (e.target as Element).closest<HTMLElement>('.moment')
          if (e.pointerType !== 'mouse' || !card) return
          const b = card.getBoundingClientRect()
          card.style.setProperty('--tiltX', (0.5 - (e.clientY - b.top) / b.height) * 12 + 'deg')
          card.style.setProperty('--tiltY', ((e.clientX - b.left) / b.width - 0.5) * 15 + 'deg')
        }}
      >
        {moments.slice(0, full ? 8 : 4).map(
          ([title, pic, type], i) =>
            (filter === 'All' || type === filter) && (
              <Preview key={title} className="moment" start={i}>
                <img loading="lazy" className={pic} alt="" src={imagePath(pic)} />
                <i>
                  <Play />
                </i>
                <span>{title}</span>
              </Preview>
            ),
        )}
      </div>
      {full && (
        <p className="fine">The gallery pairs wedding footage with illustrated reel ideas.</p>
      )}
    </section>
  )
}
