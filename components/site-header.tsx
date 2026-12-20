
'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navigation } from '@/lib/company'

const mainNavItems = navigation.filter((item) => item.href !== '/request-quote')

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Product detail pages start with a light ivory background rather than a dark hero banner.
  const isLightTop = pathname.startsWith('/products/') && pathname !== '/products'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className={`site-header ${scrolled || open || isLightTop ? 'is-scrolled' : ''}`}>
      <div className="container-wide header-inner">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Blue Planet International home"
        >
          <span className="brand-mark">B</span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[17px] tracking-wide">BLUE PLANET</span>
            <span className="mt-1 text-[8px] font-semibold tracking-[.25em]">
              INTERNATIONAL
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:flex"
        >
          {mainNavItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`)

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`nav-link whitespace-nowrap ${active ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Link href="/request-quote" className="button-primary header-quote">
            Request a Quote <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center xl:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="mobile-navigation border-t border-[var(--line)] bg-[var(--ivory)] px-5 py-4 text-[var(--charcoal)] xl:hidden"
        >
          <div className="container-wide flex flex-col gap-1">
            {mainNavItems.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`mobile-nav-link ${active ? 'mobile-nav-link-active' : ''}`}
                >
                  {item.label}
                </Link>
              )
            })}

            <Link
              href="/request-quote"
              onClick={() => setOpen(false)}
              className="button-primary mt-2"
            >
              Request a Quote <ArrowUpRight size={15} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
