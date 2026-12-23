'use client'

import { useEffect, useRef } from 'react'

export function Rings() {
  const mount = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const box = mount.current!
    let scene: ReturnType<typeof import('./jewellery').createRings> | undefined,
      disposed = false,
      loading = false
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (scene) {
          scene.visible(entry.isIntersecting)
          return
        }
        if (!entry.isIntersecting || loading) return
        loading = true
        try {
          const { createRings } = await import('./jewellery')
          if (disposed) return
          scene = createRings(box)
          scene.visible(true)
        } catch {
          // The gold line illustration also works on devices without WebGL.
          observer.disconnect()
        }
      },
      { rootMargin: '120px' },
    )
    observer.observe(box)
    return () => {
      disposed = true
      observer.disconnect()
      scene?.destroy()
    }
  }, [])
  return (
    <div className="bands" ref={mount} aria-hidden="true">
      <svg viewBox="0 0 440 330" fill="none" stroke="currentColor">
        <g opacity=".38">
          {[139, 145, 155].map((r) => (
            <circle key={r} cx="220" cy="165" r={r} strokeWidth=".7" />
          ))}
          {Array.from({ length: 48 }, (_, i) => (
            <path
              key={i}
              transform={'rotate(' + i * 7.5 + ' 220 165)'}
              d="M217 20 Q220 9 223 20Q220 32 217 20Z"
              strokeWidth=".6"
            />
          ))}
        </g>
        <g className="sketch" strokeWidth="5" transform="rotate(-20 220 165)">
          <ellipse cx="177" cy="165" rx="76" ry="58" />
          <ellipse cx="263" cy="165" rx="76" ry="58" />
          <path d="M263 107l-22-21 10-11h24l10 11z" strokeWidth="3" />
        </g>
      </svg>
    </div>
  )
}
