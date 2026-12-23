'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Logo } from '../ui/Logo'
import { links } from '@/config/navigation'
import { useScrollReveal } from '@/hooks/useScrollReveal'
export function Navbar() {
  const active = usePathname().slice(1)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useScrollReveal(active)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 28)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])
  return (
    <header className={(solid ? 'solid ' : '') + (open ? 'open' : '')}>
      <Logo />
      <nav id="menu">
        {links.map(([id, text]) => (
          <a key={id} aria-current={active === id ? 'page' : undefined} href={'/' + id}>
            {text}
          </a>
        ))}
      </nav>
      <a className="topCta" href="/contact">
        Enquire now <span>↗</span>
      </a>
      <button
        className="toggle"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        aria-controls="menu"
        aria-expanded={open}
      >
        {open ? '×' : '☰'}
      </button>
    </header>
  )
}
