import { Phone, MessageCircle } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { site } from '../config/site.js'

export default function CTABand() {
  const { t } = useLang()
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-ink-900">
      <div className="absolute inset-0 grid-lines opacity-30" aria-hidden="true" />
      <div className="container-x relative flex flex-col items-center gap-6 py-14 text-center sm:py-16">
        <h2 className="max-w-2xl text-2xl font-bold sm:text-3xl">{t.contact.title}</h2>
        <p className="max-w-xl text-slate-400">{t.contact.subtitle}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={site.phoneHref} className="btn-primary">
            <Phone className="h-4 w-4" /> {site.phone}
          </a>
          <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn-ghost">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
