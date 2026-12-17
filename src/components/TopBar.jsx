import { Phone, Mail, Clock } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { site } from '../data/site.js'

export default function TopBar() {
  const { t } = useLang()
  return (
    <div className="hidden border-b border-white/5 bg-ink-950/80 md:block">
      <div className="container-x flex items-center justify-between py-2 text-xs text-slate-400">
        <div className="flex items-center gap-6">
          <a href={site.phoneHref} className="flex items-center gap-2 hover:text-brand-300 transition">
            <Phone className="h-3.5 w-3.5 text-brand-400" />
            {site.phone}
          </a>
          <a href={site.emailHref} className="flex items-center gap-2 hover:text-brand-300 transition">
            <Mail className="h-3.5 w-3.5 text-brand-400" />
            {site.email}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-brand-400" />
          <span>{t.topbar.hours}</span>
        </div>
      </div>
    </div>
  )
}
