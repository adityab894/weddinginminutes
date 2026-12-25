'use client'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { Logo } from '../ui/Logo'
import { links } from '@/config/navigation'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Social } from '../ui/SocialLinks'
import { Arrow } from '../ui/Icons'
export function Navbar() {
  const active = usePathname().slice(1)
  const menu = useRef<HTMLDialogElement>(null)
  const [solid, setSolid] = useState(false)
  useScrollReveal(active)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 28)
    const desktop = matchMedia('(min-width: 1101px)')
    const onResize = () => {
      if (desktop.matches) menu.current?.close()
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      desktop.removeEventListener('change', onResize)
    }
  }, [])
  const navigation = links.map(([id, text]) => (
    <a key={id} aria-current={active === id ? 'page' : undefined} href={'/' + id}>
      {text}
    </a>
  ))
  return (
    <header className={solid ? 'solid' : undefined}>
      <Logo />
      <nav aria-label="Main">{navigation}</nav>
      <a className="topCta" href="/contact">
        Enquire now <span>↗</span>
      </a>
      <button
        className="toggle"
        onClick={() => menu.current?.showModal()}
        aria-label="Open menu"
        aria-controls="menu"
        aria-haspopup="dialog"
      >
        <svg
          width="26"
          height="20"
          viewBox="0 0 26 20"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M1 6h24M7 14h18" />
        </svg>
      </button>
      <dialog id="menu" ref={menu} aria-label="Site menu" {...{ closedby: 'any' }}>
        <div className="menuTop">
          <Logo />
          <button aria-label="Close menu" onClick={() => menu.current?.close()}>
            <svg width="24" height="24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 4l16 16M20 4L4 20" />
            </svg>
          </button>
        </div>
        <nav aria-label="Main" onClick={() => menu.current?.close()}>
          {navigation}
          <a href="/contact">
            Enquire now <Arrow />
          </a>
        </nav>
        <Social />
      </dialog>
    </header>
  )
}
