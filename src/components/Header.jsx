import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone, Truck } from 'lucide-react'
import { site } from '../data/site.js'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/diensten', label: 'Diensten' },
  { to: '/werkgebied', label: 'Werkgebied' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[var(--dos-black)]/85 backdrop-blur-lg'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3" aria-label="DOS Autotransport home">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-400 text-[var(--dos-black)] shadow-lg transition group-hover:scale-105">
            <Truck className="h-6 w-6" strokeWidth={2.4} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-tight text-white">DOS</span>
            <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-slate-400">
              Autotransport
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'text-brand-400'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-400 px-5 py-2.5 text-sm font-bold text-[var(--dos-black)] transition hover:bg-brand-300"
          >
            <Phone className="h-4 w-4" strokeWidth={2.6} />
            {site.phone}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition hover:bg-white/5 lg:hidden"
          aria-label={open ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[var(--dos-black)]/95 backdrop-blur-lg lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-base font-semibold transition ${
                    isActive
                      ? 'bg-brand-400/10 text-brand-400'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={site.phoneHref}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-400 px-5 py-3.5 text-base font-bold text-[var(--dos-black)]"
            >
              <Phone className="h-5 w-5" strokeWidth={2.6} />
              {site.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
