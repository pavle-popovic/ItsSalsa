'use client'

import { useLanguage } from '@/context/LanguageContext'

const LANGUAGES = ['en', 'es', 'it']

export default function LanguageSwitcher() {
  const { lang, setLanguage } = useLanguage()

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {LANGUAGES.map((code, index) => (
        <button
          key={code}
          onClick={() => setLanguage(code)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0 0.5rem',
            fontSize: '0.75rem',
            fontWeight: '600',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: lang === code ? '#D4820A' : '#6B7280',
            borderRight: index < LANGUAGES.length - 1 ? '1px solid #2a2a2a' : 'none',
            transition: 'color 0.2s ease',
            lineHeight: '1',
            fontFamily: 'var(--font-inter), Inter, sans-serif',
          }}
          onMouseEnter={(e) => {
            if (lang !== code) e.currentTarget.style.color = '#9ca3af'
          }}
          onMouseLeave={(e) => {
            if (lang !== code) e.currentTarget.style.color = '#6B7280'
          }}
          aria-label={`Switch to ${code.toUpperCase()}`}
          aria-pressed={lang === code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
