'use client'
import { useState, useRef, useEffect } from 'react'
import { imagePath } from '@/config/images'
import { reels } from '@/data/reels'
import { saveData } from '@/hooks/useVideoPlayer'

// Keep the previous player opaque and playing until the incoming clip has a
// decoded frame and has completely covered it. This also covers slow seeks.
export default function Reels({
  index,
  running,
  viewer = false,
  phone = false,
  onAdvance,
  onBlocked,
}: {
  index: number
  running: boolean
  viewer?: boolean
  phone?: boolean
  onAdvance?: () => void
  onBlocked?: (blocked: boolean) => void
}) {
  const fadeMs = phone ? 380 : 1000
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const [front, setFront] = useState(index)
  const [outgoing, setOutgoing] = useState<number | null>(null)
  const [error, setError] = useState<number | null>(null)
  const [started, setStarted] = useState(false)
  const next = (front + 1) % reels.length
  useEffect(() => {
    const v = videos.current[index]!
    let cancelled = false
    let frame: number | undefined
    function show() {
      if (cancelled) return
      if (index !== front) {
        setOutgoing(front)
        setFront(index)
      }
    }
    if (!running) {
      show()
    } else {
      v.muted = true
      v.play()
        .then(() => {
          if (cancelled) return
          setStarted(true)
          setError(null)
          if (index === front) return
          if (v.requestVideoFrameCallback) frame = v.requestVideoFrameCallback(show)
          else show()
        })
        .catch((e) => {
          if (cancelled || e.name === 'AbortError') return
          if (e.name !== 'NotAllowedError') setError(index)
          show()
          onBlocked?.(true)
        })
    }
    return () => {
      cancelled = true
      if (frame !== undefined) v.cancelVideoFrameCallback(frame)
    }
  }, [index, running, front, onBlocked])

  useEffect(() => {
    if (outgoing === null) return
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : fadeMs
    const timer = setTimeout(() => setOutgoing(null), delay)
    return () => clearTimeout(timer)
  }, [outgoing, fadeMs])

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return
      const hidden = i !== front && i !== outgoing && i !== index
      if (hidden || !running) v.pause()
      if (hidden && v.currentTime > 0) v.currentTime = 0
    })
  }, [front, outgoing, index, running])

  function update(i: number, v: HTMLVideoElement) {
    if (i !== index || i !== front || !v.duration) return
    if (onAdvance && running && !v.paused && v.duration - v.currentTime <= fadeMs / 1000 + 0.16)
      onAdvance()
  }
  return (
    <div
      className={viewer ? 'projection' : phone ? 'phoneReels' : 'cinema'}
      style={{ '--fade': fadeMs + 'ms' } as React.CSSProperties}
    >
      {reels.map(({ id, alt }, i) => {
        const active = i === front
        const controls = viewer && active
        return (
          <div
            className={'shot ' + id + (active ? ' live' : i === outgoing ? ' outgoing' : '')}
            key={id}
            aria-hidden={!active}
            data-reel={id}
          >
            <video
              ref={(v) => {
                videos.current[i] = v
              }}
              src={'/videos/hero/' + id + '.mp4'}
              poster={active || i === index || i === outgoing ? imagePath(id) : undefined}
              muted
              playsInline
              loop={phone}
              controls={controls}
              tabIndex={controls ? 0 : -1}
              aria-label={alt}
              preload={!phone && started && running && i === next && !saveData() ? 'auto' : 'none'}
              onTimeUpdate={(e) => update(i, e.currentTarget)}
              onEnded={() => {
                if (active && running && index === i) onAdvance?.()
              }}
            />
            {viewer && active && error === i && (
              <p role="status">This reel is unavailable. Try the next one.</p>
            )}
          </div>
        )
      })}
    </div>
  )
}
