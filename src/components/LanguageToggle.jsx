import { useLanguage } from '../context/LanguageContext.jsx'

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage()

  return (
    <div
      className="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Taal / Language"
    >
      {['nl', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-3 py-1.5 uppercase tracking-wide transition-colors duration-200 ${
            lang === code
              ? 'bg-brand text-ink-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
