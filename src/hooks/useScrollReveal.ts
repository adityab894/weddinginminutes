import { useEffect } from 'react'
export function useScrollReveal(active: string) {
  useEffect(() => {
    if (!window.IntersectionObserver) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const blocks = document.querySelectorAll(
      '.section > :is(h2,.line,.eyebrow,.btn,article,.row), .cards > *, .gallery > .moment, .split > *, .faq details, .prose > p, footer > div',
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.remove('awaiting')
            observer.unobserve(entry.target)
          }
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    function reset() {
      observer.disconnect()
      blocks.forEach((block) => block.classList.remove('awaiting'))
    }
    function setup() {
      reset()
      if (motion.matches) return
      const below = Array.from(blocks).filter(
        (block) => block.getBoundingClientRect().top >= window.innerHeight,
      )
      below.forEach((block) => {
        block.classList.add('awaiting')
        observer.observe(block)
      })
    }
    setup()
    motion.addEventListener('change', setup)
    return () => {
      reset()
      motion.removeEventListener('change', setup)
    }
  }, [active])
}
