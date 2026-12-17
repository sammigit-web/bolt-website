import { Phone, Mail } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { site } from '../data/site.js'

export default function CTABanner() {
  const { t } = useLanguage()
  return (
    <div className="container-x">
      <div className="relative overflow-hidden rounded-3xl border border-brand-400/20 bg-gradient-to-br from-ink-800 to-ink-900 p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-400/10 blur-3xl" />
        <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
              {t.contact.title}
            </h3>
            <p className="mt-2 text-sm text-slate-400">{t.contact.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn-primary">
              <Phone className="h-4 w-4" />
              {site.phone}
            </a>
            <a href={site.emailHref} className="btn-ghost">
              <Mail className="h-4 w-4" />
              {t.contact.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
