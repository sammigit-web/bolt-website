import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../i18n/translations.js'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'nl'
    return window.localStorage.getItem('dos-lang') || 'nl'
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('dos-lang', lang)
      document.documentElement.lang = lang
    }
  }, [lang])

  const value = useMemo(() => {
    const t = (path) => {
      const parts = path.split('.')
      let node = translations[lang]
      for (const part of parts) {
        if (node == null) return path
        node = node[part]
      }
      return node ?? path
    }
    return { lang, setLang, toggle: () => setLang((l) => (l === 'nl' ? 'en' : 'nl')), t }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
