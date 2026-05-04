'use client'
import { useState, useEffect } from 'react'
import { nav } from '@/lib/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const frosted = scrolled || menuOpen

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-6 sm:px-10 py-4 flex items-center justify-between transition-all duration-300 ${
          frosted ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <span
          className={`font-bold text-base sm:text-xl transition-colors duration-300 ${
            frosted ? 'text-(--color-brand-green)' : 'text-white'
          }`}
        >
          {nav.brand}
        </span>

        {/* Desktop CTA */}
        <a
          href={nav.contactHref}
          className="hidden sm:inline-block bg-(--color-brand-gold) text-green-900 font-semibold px-5 py-2 rounded-full text-sm hover:bg-yellow-400 transition-colors"
        >
          {nav.contactLabel}
        </a>

        {/* Hamburger -- visible on mobile only */}
        <button
          className="sm:hidden p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke={frosted ? '#2d6a4f' : 'white'} strokeWidth="2">
              <line x1="4" y1="4" x2="20" y2="20"/>
              <line x1="20" y1="4" x2="4" y2="20"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke={frosted ? '#2d6a4f' : 'white'} strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="16" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          )}
        </button>
      </header>

      {/* Mobile full-screen drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-(--color-brand-light) flex flex-col items-center justify-center gap-10">
          <a
            href={nav.serviceHref}
            onClick={() => setMenuOpen(false)}
            className="font-display text-4xl font-bold text-(--color-brand-green)"
          >
            {nav.serviceLabel}
          </a>
          <a
            href={nav.contactHref}
            onClick={() => setMenuOpen(false)}
            className="font-display text-4xl font-bold text-(--color-brand-green)"
          >
            {nav.contactLabel}
          </a>
        </div>
      )}
    </>
  )
}
