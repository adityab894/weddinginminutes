'use client'
import { useState, useRef, useEffect } from 'react'
import { imagePath } from '@/config/images'
import { Arrow } from '@/components/ui/Icons'
import { moments, clips } from '@/data/reels'

export function Preview({
  start = 0,
  children,
  className,
}: {
  start?: number
  children: React.ReactNode
  className: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(start)
  const [running, setRunning] = useState(false)
  const [open, setOpen] = useState(false)
  const player = useRef<HTMLVideoElement>(null)
  const [title, image, , heading, caption] = moments[index]
  function move(dir: number) {
    setIndex((i) => (i + dir + moments.length) % moments.length)
  }
  useEffect(() => {
    if (!open) return
    if (clips.has(image)) {
      const video = player.current!
      if (!running) video.pause()
      else
        video.play().catch((e) => {
          if (e.name !== 'AbortError') setRunning(false)
        })
      return
    }
    if (!running) return
    const timer = setTimeout(() => move(1), 4800)
    return () => clearTimeout(timer)
  }, [running, index, open, image])
  function show() {
    setOpen(true)
    setIndex(start)
    dialog.current?.showModal()
    setRunning(
      clips.has(moments[start][1]) || !matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
  }
  return (
    <>
      <button className={className} onClick={show}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label="Reel concepts"
        onClose={() => {
          setOpen(false)
          setRunning(false)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        {open &&
          (clips.has(image) ? (
            <video
              key={image}
              ref={player}
              className="frame"
              muted
              playsInline
              aria-label={title}
              src={'/videos/reels/' + image + '.mp4'}
              poster={imagePath(image)}
              onEnded={() => setRunning(false)}
            />
          ) : (
            <img key={image} className={'frame ' + image} src={imagePath(image)} alt={title} />
          ))}
        <div className="viewerHead">
          <small>
            {clips.has(image) ? 'Wedding film' : 'Reel concept'} · {index + 1} / {moments.length}
          </small>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            ×
          </button>
        </div>
        <div className="viewerBody">
          <h3>{heading}</h3>
          <p>{caption}</p>
          <div className="viewerActions">
            <button aria-label="Previous idea" onClick={() => move(-1)}>
              <Arrow back />
            </button>
            <button onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Play'}</button>
            <button aria-label="Next idea" onClick={() => move(1)}>
              <Arrow />
            </button>
            <a href={'/contact?idea=' + encodeURIComponent(title)}>Save to brief ↗</a>
          </div>
          <small>
            {clips.has(image) ? 'Wedding footage · Pexels' : 'Illustrative still · AI-generated'}
          </small>
        </div>
      </dialog>
    </>
  )
}
