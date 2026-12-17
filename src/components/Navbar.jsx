import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Truck } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { site } from '../data/site.js'

export default function Navbar() {
  const { t, lang, toggle } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/diensten', label: t.nav.services },
    { to: '/werkgebied', label: t.nav.area },
    { to: '/over-ons', label: t.nav.about },
    { to: '/faq', label: t.nav.faq },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-white/10 bg-ink-950/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-400 text-ink-950 shadow-[0_8px_24px_-8px_rgba(255,204,0,0.7)] transition group-hover:scale-105">
            <Truck className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-tight text-white">
              DOS
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
              Autotransport
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = location.pathname === l.to
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-white/5 text-brand-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            className="hidden rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:border-brand-400/60 hover:text-brand-300 sm:block"
            aria-label="Switch language"
          >
            {lang === 'nl' ? 'EN' : 'NL'}
          </button>
          <a href={site.phoneHref} className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            <Phone className="h-4 w-4" />
            {t.nav.cta}
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink-950/95 backdrop-blur-xl lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-brand-300"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <a href={site.phoneHref} className="btn-primary flex-1">
                <Phone className="h-4 w-4" />
                {t.nav.cta}
              </a>
              <button
                onClick={toggle}
                className="rounded-full border border-white/15 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                {lang === 'nl' ? 'EN' : 'NL'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
