'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { translations, defaultLanguage } from '@/lib/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(defaultLanguage)

  useEffect(() => {
    const saved = localStorage.getItem('itssalsa-lang')
    if (saved && translations[saved]) setLang(saved)
  }, [])

  const setLanguage = (l) => {
    setLang(l)
    localStorage.setItem('itssalsa-lang', l)
  }

  const t = (key) => {
    const keys = key.split('.')
    let val = translations[lang]
    for (const k of keys) val = val?.[k]
    return val || key
  }

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
