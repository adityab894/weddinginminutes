'use client'
import { Arrow } from '@/components/ui/Icons'
import { useState, useRef } from 'react'
import { originalReel } from '@/config/social'
import { reels } from '@/data/reels'
import Reels from '../reels/ReelPlayer'
import { useVideoPlayer } from '@/hooks/useVideoPlayer'
export function Hero() {
  const [index, setIndex] = useState(0)
  const { hero, paused, visible, setPaused } = useVideoPlayer()
  const [watching, setWatching] = useState(false)

  const viewer = useRef<HTMLDialogElement>(null)
  const touch = useRef<React.Touch | null>(null)
  function move(dir: number) {
    setIndex((i) => (i + dir + reels.length) % reels.length)
  }
  const { title, id } = reels[index]
  function watch() {
    setWatching(true)
    viewer.current?.showModal()
  }
  function swipe(e: React.TouchEvent<HTMLElement>) {
    const start = touch.current
    touch.current = null
    if (!start || (e.target as Element).closest('video')) return
    const dx = start.clientX - e.changedTouches[0].clientX
    const dy = start.clientY - e.changedTouches[0].clientY
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) move(Math.sign(dx))
  }
  return (
    <section
      className="hero"
      ref={hero}
      aria-label="Indian wedding reels"
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? e.touches[0] : null
      }}
      onTouchEnd={swipe}
    >
      <Reels
        index={index}
        running={!paused && visible && !watching}
        onAdvance={() => setIndex((index + 1) % reels.length)}
        onBlocked={setPaused}
      />
      <div className="heroText">
        <small className="eyebrow">Wedding content &amp; social media</small>
        <h1>
          Your wedding,
          <br />
          <em>shared in minutes.</em>
        </h1>
        <p>
          We film your rituals, make reels with your friends and manage your social accounts while
          you celebrate.
        </p>
        <div className="heroActions">
          <a className="btn" href="/packages">
            Explore packages <Arrow />
          </a>
        </div>
      </div>
      <div className="heroFoot">
        <a className="scroll" href="#reels">
          Scroll to explore <span>↓</span>
        </a>
        <button
          className="place"
          onClick={watch}
          aria-label={'Watch ' + title}
          aria-haspopup="dialog"
          aria-controls="wedding-films"
        >
          <svg
            width="18"
            height="17"
            viewBox="0 0 20 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <rect x="1" y="1" width="18" height="16" rx="2" />
            <path d="M5 1v16M15 1v16M1 6h4M1 12h4M15 6h4M15 12h4M5 9h10" />
          </svg>
          <span key={id}>{title}</span>
        </button>
      </div>
      <dialog
        id="wedding-films"
        className="screening"
        ref={viewer}
        aria-label="Indian wedding films"
        {...{ closedby: 'any' }}
        onClose={() => setWatching(false)}
        onKeyDown={(e) => {
          if (
            e.target instanceof HTMLVideoElement ||
            e.altKey ||
            e.ctrlKey ||
            e.metaKey ||
            e.shiftKey
          )
            return
          switch (e.key) {
            case 'ArrowRight':
              move(1)
              break
            case 'ArrowLeft':
              move(-1)
              break
            case 'Home':
              setIndex(0)
              break
            case 'End':
              setIndex(reels.length - 1)
              break
            default:
              return
          }
          e.preventDefault()
        }}
      >
        <div className="viewerHead">
          <small>
            Wedding reel · 0{index + 1} / 0{reels.length}
          </small>
          <button aria-label="Close" onClick={() => viewer.current?.close()}>
            ×
          </button>
        </div>
        {watching && <Reels viewer index={index} running />}
        <div className="viewerActions">
          <button aria-label="Previous reel" onClick={() => move(-1)}>
            <Arrow back />
          </button>
          <div aria-live="polite">
            <h3>{title}</h3>
            <a
              className="originalReel"
              href={originalReel}
              target="_blank"
              rel="noopener noreferrer"
            >
              Full reel on Instagram ↗
            </a>
          </div>
          <button aria-label="Next reel" onClick={() => move(1)}>
            <Arrow />
          </button>
        </div>
      </dialog>
    </section>
  )
}
