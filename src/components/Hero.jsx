import { Link } from 'react-router-dom'
import { Phone, ArrowRight, ShieldCheck, Clock, MapPinned, Users } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { site } from '../config/site.js'

export default function Hero() {
  const { t } = useLanguage()

  const stats = [
    { icon: MapPinned, value: '3', label: t('hero.stat1') },
    { icon: Clock, value: '24/7', label: t('hero.stat2') },
    { icon: ShieldCheck, value: '0', label: t('hero.stat3') },
    { icon: Users, value: '2', label: t('hero.stat4') },
  ]

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2244746/pexels-photo-2244746.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Autotransport"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/80 to-ink-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/30" />
      </div>

      <div className="container-x relative py-24 sm:py-32 lg:py-40">
        <div className="max-w-2xl animate-fade-up">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {t('hero.eyebrow')}
          </span>
          <h1 className="mt-5 font-display text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            {t('hero.subtitle')}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              {t('hero.ctaPrimary')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={site.phoneHref} className="btn-ghost">
              <Phone className="h-4 w-4" />
              {site.phone}
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-ink-900/60 p-5 backdrop-blur-sm"
            >
              <s.icon className="h-5 w-5 text-brand" />
              <div className="mt-3 font-display text-2xl font-extrabold text-white">{s.value}</div>
              <div className="mt-1 text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
