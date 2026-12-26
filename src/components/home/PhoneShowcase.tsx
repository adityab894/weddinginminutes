'use client'

import { useState } from 'react'
import { originalReel } from '@/config/social'
import { reels } from '@/data/reels'
import { usePhoneScroll } from '@/hooks/usePhoneScroll'
import { useVideoPlayer } from '@/hooks/useVideoPlayer'
import Reels from '../reels/ReelPlayer'
import { Arrow, Play } from '../ui/Icons'
import styles from './PhoneShowcase.module.css'

function Halo() {
  return (
    <svg
      className={styles.halo}
      viewBox="-250 -250 500 500"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <g transform="rotate(-29)" strokeDasharray="166 14">
        <circle r="201" pathLength="360" strokeWidth=".6" />
        <circle r="206" pathLength="360" strokeWidth=".45" />
      </g>
      <circle r="186" strokeDasharray="1 5" strokeWidth="1.4" />
      {Array.from({ length: 72 }, (_, i) =>
        i % 36 >= 10 && i % 36 <= 12 ? null : (
          <path
            key={i}
            transform={'rotate(' + i * 5 + ')'}
            strokeWidth=".6"
            d={i % 3 === 0 ? 'M0 170V200 M0 206V218' : 'M0 190V201'}
          />
        ),
      )}
      {[-1, 1].map((side) => (
        <g key={side} transform={'scale(' + side + ' ' + side + ') translate(165 -119)'}>
          <path d="M0 -22Q1 -1 14 0Q1 1 0 22Q-1 1 -14 0Q-1 -1 0 -22Z" fill="currentColor" />
          <path
            d="M-17 -17Q-16 -10 -12 -10Q-16 -10 -17 -3Q-18 -10 -22 -10Q-18 -10 -17 -17Z"
            fill="currentColor"
          />
        </g>
      ))}
    </svg>
  )
}

export function PhoneShowcase() {
  const [index, select] = useState(0)
  const { hero: stage, visible, paused, setPaused } = useVideoPlayer()
  const { track, device } = usePhoneScroll(stage, select)
  const { title, alt } = reels[index]
  function move(delta: number) {
    select((current) => (current + delta + reels.length) % reels.length)
  }
  return (
    <div ref={track} className={styles.track} id="sangeet">
      <section ref={stage} className={styles.stage} aria-label="Sangeet reel showcase">
        <div className={styles.heading}>
          <small className="eyebrow">The sangeet</small>
          <h2>
            One night, <em>three moments.</em>
          </h2>
        </div>
        <div className={styles.scene}>
          <Halo />
          <div ref={device} className={styles.phone}>
            <canvas hidden aria-hidden="true" />
            <button
              type="button"
              className={styles.face}
              onClick={() => setPaused(!paused)}
              aria-label={(paused ? 'Play ' : 'Pause ') + title}
              aria-describedby="sangeet-description"
            >
              <span className={styles.screen}>
                <Reels phone index={index} running={visible && !paused} onBlocked={setPaused} />
                <span className={styles.island} />
                <span className={styles.playback}>
                  {paused ? (
                    <Play />
                  ) : (
                    <svg
                      width="14"
                      height="16"
                      viewBox="0 0 14 16"
                      aria-hidden="true"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M4 2v12M10 2v12" />
                    </svg>
                  )}
                </span>
              </span>
            </button>
          </div>
        </div>
        <div className={styles.controls}>
          <span id="sangeet-description" hidden>
            {alt}
          </span>
          <div className={styles.chapters} role="group" aria-label="Choose a sangeet moment">
            {reels.map((reel, i) => (
              <button
                key={reel.id}
                type="button"
                aria-pressed={index === i}
                onClick={() => select(i)}
              >
                <small>0{i + 1}</small>
                {reel.title}
                <Arrow />
              </button>
            ))}
          </div>
          <div className={styles.pager}>
            <button type="button" aria-label="Previous moment" onClick={() => move(-1)}>
              <Arrow back />
            </button>
            <div aria-live="polite">
              <small>
                0{index + 1} / 0{reels.length}
              </small>
              {title}
            </div>
            <button type="button" aria-label="Next moment" onClick={() => move(1)}>
              <Arrow />
            </button>
          </div>
          <a href={originalReel} target="_blank" rel="noopener noreferrer">
            Full reel on Instagram <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  )
}
