import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Truck } from 'lucide-react'
import { site } from '../data/site.js'

const quickLinks = [
  { to: '/diensten', label: 'Diensten' },
  { to: '/werkgebied', label: 'Werkgebied' },
  { to: '/faq', label: 'Veelgestelde vragen' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[var(--dos-black)]">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-400 text-[var(--dos-black)]">
              <Truck className="h-6 w-6" strokeWidth={2.4} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-tight text-white">DOS</span>
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-slate-400">
                Autotransport
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            Voertuigtransport en pechhulpservice met vakkennis. Van oldtimer tot beschadigde auto,
            dag en nacht bereikbaar in heel Nederland en daarbuiten.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Navigatie</h3>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-slate-400 transition hover:text-brand-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Contact</h3>
          <ul className="mt-5 space-y-4">
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-brand-400"
              >
                <Phone className="h-4 w-4 text-brand-400" strokeWidth={2.4} />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-brand-400"
              >
                <Mail className="h-4 w-4 text-brand-400" strokeWidth={2.4} />
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-brand-400" strokeWidth={2.4} />
              {site.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} DOS Autotransport &amp; Pechhulpservice. Alle rechten voorbehouden.</p>
          <p>Dag en nacht bereikbaar — geen toeslag in weekend of avond.</p>
        </div>
      </div>
    </footer>
  )
}
