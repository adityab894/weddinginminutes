import { useEffect, useRef, type RefObject } from 'react'
import { reels } from '@/data/reels'
import { saveData } from './useVideoPlayer'

export function usePhoneScroll(
  stageRef: RefObject<HTMLElement | null>,
  select: (index: number) => void,
) {
  const track = useRef<HTMLDivElement>(null)
  const device = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = track.current!
    const stage = stageRef.current!
    const handset = device.current!
    const canvas = handset.querySelector('canvas')!
    const glass = handset.querySelector('button')!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let model: ReturnType<typeof import('@/components/animations/phone').createPhone> | undefined
    let near = false,
      disposed = false,
      requested = false
    let frame = 0,
      drawn = NaN,
      previous = -1,
      width = 0,
      travel = 0,
      top = 0

    function paint() {
      frame = 0
      if (!near || document.hidden || !width) return
      const fixed = motion.matches || travel < 1
      const offset = top - section.getBoundingClientRect().top
      const progress = fixed ? 0.5 : Math.max(0, Math.min(1, offset / travel))
      // A tap chooses a clip until the next scroll boundary.
      const chapter = Math.min(reels.length - 1, Math.floor(progress * reels.length))
      if (!fixed && chapter !== previous) {
        select(chapter)
        previous = chapter
      }
      const angle = fixed ? 0 : Math.max(-1, Math.min(1, ((offset - travel / 2) / travel) * 1.25))
      if (angle === drawn) return
      drawn = angle
      const yaw = -0.07 + angle * 0.65
      const pitch = 0.045 * Math.cos(angle * Math.PI)
      const roll = angle * 0.15
      glass.style.transform =
        'rotateY(' + yaw + 'rad) rotateX(' + pitch + 'rad) rotateZ(' + roll + 'rad)'
      handset.style.setProperty('--glint', 40 + angle * 80 + '%')
      if (model) {
        model.draw(pitch, yaw, roll, width)
        canvas.hidden = false
      }
    }
    function schedule() {
      if (!frame && near && !document.hidden) frame = requestAnimationFrame(paint)
    }
    function resize() {
      drawn = NaN
      width = handset.getBoundingClientRect().width
      travel = section.offsetHeight - stage.offsetHeight
      top = parseFloat(getComputedStyle(stage).top) || 0
      schedule()
    }
    function fallback() {
      canvas.hidden = true
      model?.dispose()
      model = undefined
    }
    async function prepare() {
      if (requested || motion.matches || saveData()) return
      requested = true
      try {
        const { createPhone } = await import('@/components/animations/phone')
        if (disposed) return
        model = createPhone(canvas)
        drawn = NaN
        schedule()
      } catch {
        fallback()
      }
    }
    function preferences() {
      if (near) void prepare()
      resize()
    }
    const visibility = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting
        if (near) {
          resize()
          void prepare()
        }
      },
      { rootMargin: '240px 0px' },
    )
    const size = new ResizeObserver(resize)
    size.observe(section)
    size.observe(handset)
    visibility.observe(section)
    canvas.addEventListener('webglcontextlost', fallback)
    document.addEventListener('visibilitychange', schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    motion.addEventListener('change', preferences)
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      visibility.disconnect()
      size.disconnect()
      canvas.removeEventListener('webglcontextlost', fallback)
      document.removeEventListener('visibilitychange', schedule)
      window.removeEventListener('scroll', schedule)
      motion.removeEventListener('change', preferences)
      fallback()
    }
  }, [select, stageRef])
  return { track, device }
}
