'use client'

import Link from 'next/link'
import { Instagram } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer
      style={{
        backgroundColor: '#080808',
        borderTop: '1px solid #C9A84C22',
      }}
    >
      {/* Main footer content */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '4rem 1.5rem 2rem',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '3rem',
            marginBottom: '3rem',
          }}
        >
          {/* Brand column */}
          <div>
            <Link
              href="/"
              style={{
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'baseline',
                marginBottom: '1rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                  fontSize: '1.75rem',
                  fontWeight: '700',
                  color: '#FAFAFA',
                }}
              >
                It&apos;s{' '}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                  fontSize: '1.75rem',
                  fontWeight: '700',
                  color: '#D4820A',
                }}
              >
                Salsa
              </span>
            </Link>
            <p
              style={{
                color: '#6B7280',
                fontSize: '0.9rem',
                lineHeight: '1.7',
                marginBottom: '1.5rem',
                marginTop: '0.25rem',
              }}
            >
              {t('footer.tagline')}
            </p>
            <a
              href="https://www.instagram.com/itsalsamovement/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#C9A84C',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FAFAFA')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#C9A84C')}
            >
              <Instagram size={18} />
              @itsalsamovement
            </a>
          </div>

          {/* Navigation column */}
          <div>
            <h4
              style={{
                color: '#FAFAFA',
                fontSize: '0.8125rem',
                fontWeight: '600',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
              }}
            >
              {t('footer.nav_heading')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { href: '/', labelKey: 'nav.home' },
                { href: '/classes', labelKey: 'nav.classes' },
                { href: '/about', labelKey: 'nav.about' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      color: '#6B7280',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FAFAFA')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes column */}
          <div>
            <h4
              style={{
                color: '#FAFAFA',
                fontSize: '0.8125rem',
                fontWeight: '600',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
              }}
            >
              {t('footer.classes_heading')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                'Salsa Beginners',
                'Mambo On2',
                'Lady Styling',
                'Salsa Open Level',
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/classes"
                    style={{
                      color: '#6B7280',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FAFAFA')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructors & Contact */}
          <div>
            <h4
              style={{
                color: '#FAFAFA',
                fontSize: '0.8125rem',
                fontWeight: '600',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
              }}
            >
              {t('footer.instructors_heading')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'Federico Molendi', ig: 'https://www.instagram.com/federico.molendi/' },
                { label: 'Pavle Popovic', ig: 'https://www.instagram.com/pavlepopovic204/' },
                { label: 'The Mambo Guild', ig: 'https://www.instagram.com/themamboguild/' },
                { label: 'Roberta Bagaglini', ig: 'https://www.instagram.com/roberta_bagaglini/' },
              ].map((instructor) => (
                <li key={instructor.label}>
                  <a
                    href={instructor.ig}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#6B7280',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      transition: 'color 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FAFAFA')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}
                  >
                    <Instagram size={13} />
                    {instructor.label}
                  </a>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                {t('footer.location')}
              </p>
              <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>
                {t('footer.address')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid #2a2a2a',
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <p style={{ color: '#4b5563', fontSize: '0.8125rem', margin: 0 }}>
            &copy; {currentYear} It&apos;s Salsa Movement. {t('footer.copyright')}
          </p>
          <p style={{ color: '#374151', fontSize: '0.8125rem', margin: 0 }}>
            {t('footer.crafted')}
          </p>
        </div>
      </div>
    </footer>
  )
}
