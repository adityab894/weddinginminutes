import { useState, useRef, useEffect } from 'react'
export function saveData() {
  return (
    typeof navigator !== 'undefined' &&
    !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  )
}
export function useVideoPlayer() {
  const [paused, setPaused] = useState(true)
  const [visible, setVisible] = useState(false)
  const hero = useRef<HTMLElement>(null)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const preferences = () => setPaused(motion.matches || saveData())
    preferences()
    motion.addEventListener('change', preferences)
    let inFrame = true
    const sync = () => setVisible(inFrame && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        inFrame = entry.intersectionRatio >= 0.12
        sync()
      },
      { threshold: 0.12 },
    )
    observer.observe(hero.current!)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', preferences)
    }
  }, [])
  return { hero, paused, visible, setPaused }
}
