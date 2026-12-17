import { Phone, Mail } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { site } from '../data/site.js'

export default function CTASection() {
  const { t } = useLang()
  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-brand-400/20 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl" />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="eyebrow">{t.contact.eyebrow}</span>
              <h2 className="h-display mt-4 text-3xl leading-tight sm:text-4xl">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-slate-400">{t.contact.subtitle}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={site.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" />
                {site.phone}
              </a>
              <a href={site.emailHref} className="btn-ghost">
                <Mail className="h-4 w-4" />
                E-mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
