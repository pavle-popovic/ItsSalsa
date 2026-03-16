'use client'

import Link from 'next/link'
import { ArrowRight, Music, Users, Star } from 'lucide-react'
import ClassCard from '@/components/ClassCard'
import { useLanguage } from '@/context/LanguageContext'

function HeroSection() {
  const { t } = useLanguage()

  return (
    <section
      style={{
        minHeight: '100vh',
        backgroundColor: '#080808',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient effects */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 90% 70% at 50% -10%, rgba(212, 130, 10, 0.14) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '200px',
          background: 'linear-gradient(to top, #080808, transparent)',
          pointerEvents: 'none',
        }}
      />
      {/* Subtle grid texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          maxWidth: '900px',
          margin: '0 auto',
          padding: '6rem 1.5rem 4rem',
        }}
      >
        {/* Label */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: '1px solid rgba(201, 168, 76, 0.3)',
            borderRadius: '9999px',
            padding: '0.375rem 1rem',
            marginBottom: '2.5rem',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#C9A84C',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              color: '#C9A84C',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {t('hero.label')}
          </span>
        </div>

        {/* Main heading */}
        <h1
          style={{
            fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
            margin: '0 0 0.25rem',
            lineHeight: '0.95',
          }}
        >
          <span
            style={{
              display: 'block',
              fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
              fontWeight: '800',
              color: '#FAFAFA',
              letterSpacing: '-0.02em',
            }}
          >
            {t('hero.title1')}
          </span>
          <span
            style={{
              display: 'block',
              fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
              fontWeight: '800',
              color: '#D4820A',
              letterSpacing: '-0.02em',
            }}
          >
            {t('hero.title2')}
          </span>
        </h1>

        {/* Divider */}
        <div
          style={{
            width: '60px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
            margin: '2rem auto',
          }}
        />

        {/* Tagline */}
        <p
          style={{
            color: '#9ca3af',
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            fontWeight: '300',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '3rem',
          }}
        >
          {t('hero.tagline')}
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Link href="/classes" className="btn-primary">
            {t('hero.cta_primary')}
            <ArrowRight size={16} />
          </Link>
          <Link href="/about" className="btn-outline">
            {t('hero.cta_secondary')}
          </Link>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'flex',
            gap: '2.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: '5rem',
            paddingTop: '3rem',
            borderTop: '1px solid #1a1a1a',
          }}
        >
          {[
            { value: '3', labelKey: 'stats.instructors' },
            { value: '6+', labelKey: 'stats.weekly_classes' },
            { value: '3', labelKey: 'stats.dance_styles' },
          ].map((stat) => (
            <div key={stat.labelKey} style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                  fontSize: '2.25rem',
                  fontWeight: '700',
                  color: '#D4820A',
                  lineHeight: '1',
                  marginBottom: '0.375rem',
                }}
              >
                {stat.value}
              </div>
              <div style={{ color: '#6B7280', fontSize: '0.8125rem', letterSpacing: '0.05em' }}>
                {t(stat.labelKey)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function UpcomingClassesSection({ classes }) {
  const { t } = useLanguage()

  return (
    <section style={{ backgroundColor: '#111111', padding: '5rem 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p
            style={{
              color: '#D4820A',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            {t('upcoming.eyebrow')}
          </p>
          <h2
            className="section-heading"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '700',
              margin: '0 0 1rem',
            }}
          >
            {t('upcoming.heading')}
          </h2>
          <p style={{ color: '#6B7280', maxWidth: '480px', margin: '0 auto', lineHeight: '1.7' }}>
            {t('upcoming.sub')}
          </p>
        </div>

        {/* Class cards */}
        {classes.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2.5rem',
            }}
          >
            {classes.map((cls) => (
              <ClassCard key={cls.id} classData={cls} onBook={null} />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '3rem',
              color: '#6B7280',
            }}
          >
            <p>{t('upcoming.empty')}</p>
          </div>
        )}

        <div style={{ textAlign: 'center' }}>
          <Link href="/classes" className="btn-outline">
            {t('upcoming.view_all')}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

function AboutTeaserSection() {
  const { t } = useLanguage()

  const features = [
    {
      icon: <Music size={22} style={{ color: '#D4820A' }} />,
      titleKey: 'about_teaser.feature1_title',
      descKey: 'about_teaser.feature1_desc',
    },
    {
      icon: <Users size={22} style={{ color: '#D4820A' }} />,
      titleKey: 'about_teaser.feature2_title',
      descKey: 'about_teaser.feature2_desc',
    },
    {
      icon: <Star size={22} style={{ color: '#D4820A' }} />,
      titleKey: 'about_teaser.feature3_title',
      descKey: 'about_teaser.feature3_desc',
    },
  ]

  return (
    <section style={{ backgroundColor: '#080808', padding: '5rem 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Text content */}
          <div>
            <p
              style={{
                color: '#D4820A',
                fontSize: '0.75rem',
                fontWeight: '600',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
              }}
            >
              {t('about_teaser.eyebrow')}
            </p>
            <h2
              className="section-heading"
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                fontWeight: '700',
                margin: '0 0 1.5rem',
                lineHeight: '1.2',
              }}
            >
              {t('about_teaser.heading')}
            </h2>
            <div
              style={{
                width: '3rem',
                height: '2px',
                background: 'linear-gradient(90deg, #C9A84C, transparent)',
                marginBottom: '1.5rem',
              }}
            />
            <p
              style={{
                color: '#9ca3af',
                lineHeight: '1.8',
                marginBottom: '1.25rem',
                fontSize: '0.9375rem',
              }}
            >
              {t('about_teaser.p1')}
            </p>
            <p
              style={{
                color: '#6B7280',
                lineHeight: '1.8',
                marginBottom: '2rem',
                fontSize: '0.9375rem',
              }}
            >
              {t('about_teaser.p2')}
            </p>
            <Link href="/about" className="btn-primary">
              {t('about_teaser.cta')}
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Feature cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {features.map((feature) => (
              <div
                key={feature.titleKey}
                style={{
                  backgroundColor: '#111111',
                  border: '1px solid #2a2a2a',
                  borderRadius: '0.75rem',
                  padding: '1.25rem',
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  transition: 'border-color 0.2s ease',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '0.5rem',
                    backgroundColor: 'rgba(212, 130, 10, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {feature.icon}
                </div>
                <div>
                  <h4
                    style={{
                      color: '#FAFAFA',
                      fontSize: '0.9375rem',
                      fontWeight: '600',
                      marginBottom: '0.375rem',
                      margin: '0 0 0.375rem',
                    }}
                  >
                    {t(feature.titleKey)}
                  </h4>
                  <p style={{ color: '#6B7280', fontSize: '0.875rem', lineHeight: '1.6', margin: 0 }}>
                    {t(feature.descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PricingSection() {
  const { t } = useLanguage()

  const plans = [
    {
      nameKey: 'pricing.dropin_name',
      price: '€15',
      periodKey: 'pricing.dropin_period',
      descKey: 'pricing.dropin_desc',
      featureKeys: [
        'pricing.dropin_f1',
        'pricing.dropin_f2',
        'pricing.dropin_f3',
        'pricing.dropin_f4',
      ],
      isFeatured: false,
      ctaKey: 'pricing.dropin_cta',
      href: '/classes',
    },
    {
      nameKey: 'pricing.monthly_name',
      price: '€50',
      periodKey: 'pricing.monthly_period',
      descKey: 'pricing.monthly_desc',
      featureKeys: [
        'pricing.monthly_f1',
        'pricing.monthly_f2',
        'pricing.monthly_f3',
        'pricing.monthly_f4',
      ],
      isFeatured: true,
      ctaKey: 'pricing.monthly_cta',
      href: '/classes',
    },
  ]

  return (
    <section style={{ backgroundColor: '#111111', padding: '5rem 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p
            style={{
              color: '#D4820A',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            {t('pricing.eyebrow')}
          </p>
          <h2
            className="section-heading"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '700',
              margin: '0 0 1rem',
            }}
          >
            {t('pricing.heading')}
          </h2>
          <p style={{ color: '#6B7280', maxWidth: '400px', margin: '0 auto', lineHeight: '1.7' }}>
            {t('pricing.sub')}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            maxWidth: '700px',
            margin: '0 auto',
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.nameKey}
              style={{
                backgroundColor: '#1a1a1a',
                border: plan.isFeatured ? '1px solid #D4820A' : '1px solid #2a2a2a',
                borderRadius: '0.875rem',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: plan.isFeatured ? '0 0 40px rgba(212, 130, 10, 0.15)' : 'none',
                position: 'relative',
              }}
            >
              {plan.isFeatured && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#D4820A',
                    color: '#FAFAFA',
                    fontSize: '0.6875rem',
                    fontWeight: '700',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '0.25rem 0.875rem',
                    borderRadius: '9999px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {t('pricing.best_value')}
                </div>
              )}

              <div style={{ marginBottom: '1.5rem' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#FAFAFA',
                    marginBottom: '0.5rem',
                  }}
                >
                  {t(plan.nameKey)}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', lineHeight: '1.6', margin: 0 }}>
                  {t(plan.descKey)}
                </p>
              </div>

              <div style={{ marginBottom: '1.75rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                    fontSize: '3rem',
                    fontWeight: '800',
                    color: '#C9A84C',
                    lineHeight: '1',
                  }}
                >
                  {plan.price}
                </span>
                <span style={{ color: '#6B7280', fontSize: '0.875rem', marginLeft: '0.375rem' }}>
                  {t(plan.periodKey)}
                </span>
              </div>

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                {plan.featureKeys.map((featureKey) => (
                  <li key={featureKey} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                    <div
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(212, 130, 10, 0.15)',
                        border: '1px solid rgba(212, 130, 10, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: '#D4820A',
                        }}
                      />
                    </div>
                    <span style={{ color: '#d1d5db', fontSize: '0.9rem' }}>{t(featureKey)}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 'auto' }}>
                <Link
                  href={plan.href}
                  className={plan.isFeatured ? 'btn-primary' : 'btn-outline'}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {t(plan.ctaKey)}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomeClient({ upcomingClasses }) {
  return (
    <>
      <HeroSection />
      <UpcomingClassesSection classes={upcomingClasses} />
      <AboutTeaserSection />
      <PricingSection />
    </>
  )
}
