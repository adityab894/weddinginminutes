'use client'
import { useRef, useState } from 'react'
import { imagePath } from '@/config/images'
import { moments } from '@/data/reels'
import { Arrow, Play } from '../ui/Icons'
import { Preview } from '../reels/ReelModal'
export function Gallery({ full = false }) {
  const [filter, setFilter] = useState('All')
  const strip = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const ideas = moments.slice(0, full ? moments.length : 4)
  function stepSize() {
    const cards = strip.current!.querySelectorAll<HTMLElement>('.moment')
    return cards[1].offsetLeft - cards[0].offsetLeft
  }
  function browse(direction: number) {
    strip.current?.scrollTo({
      left: (current + direction) * stepSize(),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  return (
    <section className={full ? 'section' : 'section featuredReels'} id="reels">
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
        ref={strip}
        onScroll={
          full
            ? undefined
            : (e) => {
                const step = stepSize()
                if (step > 0)
                  setCurrent(
                    Math.max(
                      0,
                      Math.min(ideas.length - 1, Math.round(e.currentTarget.scrollLeft / step)),
                    ),
                  )
              }
        }
        onPointerMove={(e) => {
          const card = (e.target as Element).closest<HTMLElement>('.moment')
          if (e.pointerType !== 'mouse' || !card) return
          const b = card.getBoundingClientRect()
          card.style.setProperty('--tiltX', (0.5 - (e.clientY - b.top) / b.height) * 12 + 'deg')
          card.style.setProperty('--tiltY', ((e.clientX - b.left) / b.width - 0.5) * 15 + 'deg')
        }}
      >
        {ideas.map(
          ([title, pic, type], i) =>
            (filter === 'All' || type === filter) && (
              <Preview key={title} className="moment" start={i}>
                <img loading="lazy" className={pic} alt="" src={imagePath(pic)} />
                <i aria-hidden="true">
                  <Play />
                </i>
                <span>
                  <small>{type}</small>
                  {title}
                </span>
              </Preview>
            ),
        )}
      </div>
      {!full && (
        <div className="reelBrowse">
          <a className="inline" href="/stories">
            All reel ideas <Arrow />
          </a>
          <div>
            <button aria-label="Previous idea" onClick={() => browse(-1)} disabled={current === 0}>
              <Arrow back />
            </button>
            <span aria-live="polite">
              {current + 1} / {ideas.length}
            </span>
            <button
              aria-label="Next idea"
              onClick={() => browse(1)}
              disabled={current === ideas.length - 1}
            >
              <Arrow />
            </button>
          </div>
        </div>
      )}
      {full && (
        <p className="fine">The gallery pairs wedding footage with illustrated reel ideas.</p>
      )}
    </section>
  )
}
