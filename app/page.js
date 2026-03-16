import Link from 'next/link'
import { ArrowRight, Music, Users, Star } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import ClassCard from '@/components/ClassCard'

async function getUpcomingClasses() {
  try {
    const today = new Date().toISOString().split('T')[0]
    const { data, error } = await supabase
      .from('classes')
      .select('*')
      .gte('date', today)
      .order('date', { ascending: true })
      .order('time', { ascending: true })
      .limit(3)

    if (error) {
      console.error('Error fetching classes:', error)
      return []
    }
    return data || []
  } catch (err) {
    console.error('Failed to fetch classes:', err)
    return []
  }
}

function HeroSection() {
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
            Salsa Dance School &bull; Roma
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
            IT&apos;S SALSA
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
            MOVEMENT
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
          Where passion meets rhythm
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
            View Classes
            <ArrowRight size={16} />
          </Link>
          <Link href="/about" className="btn-outline">
            Learn More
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
            { value: '3', label: 'Expert Instructors' },
            { value: '6+', label: 'Weekly Classes' },
            { value: '3', label: 'Dance Styles' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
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
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function UpcomingClassesSection({ classes }) {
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
            Up Next
          </p>
          <h2
            className="section-heading"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '700',
              margin: '0 0 1rem',
            }}
          >
            Upcoming Classes
          </h2>
          <p style={{ color: '#6B7280', maxWidth: '480px', margin: '0 auto', lineHeight: '1.7' }}>
            Join us on the dance floor. Book your spot in one of our upcoming classes.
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
            <p>No upcoming classes scheduled. Check back soon.</p>
          </div>
        )}

        <div style={{ textAlign: 'center' }}>
          <Link href="/classes" className="btn-outline">
            View All Classes
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

function AboutTeaserSection() {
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
              Who We Are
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
              Born from a Love of Salsa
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
              It&apos;s Salsa Movement was founded by a community of dedicated salsa enthusiasts who believe
              that dance is more than steps — it&apos;s a conversation, a feeling, a way of life.
            </p>
            <p
              style={{
                color: '#6B7280',
                lineHeight: '1.8',
                marginBottom: '2rem',
                fontSize: '0.9375rem',
              }}
            >
              Our instructors bring together the authentic flavor of Cuban salsa, the precision of New York
              On2, and the grace of lady styling — creating a complete dance experience in the heart of Roma.
            </p>
            <Link href="/about" className="btn-primary">
              Meet Our Teachers
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Feature cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              {
                icon: <Music size={22} style={{ color: '#D4820A' }} />,
                title: 'Authentic Styles',
                desc: 'Cuban salsa, New York On2 Mambo, and Lady Styling — rooted in tradition, taught with passion.',
              },
              {
                icon: <Users size={22} style={{ color: '#D4820A' }} />,
                title: 'All Levels Welcome',
                desc: 'Whether you have never danced or are refining advanced technique, there is a class for you.',
              },
              {
                icon: <Star size={22} style={{ color: '#D4820A' }} />,
                title: 'Expert Instructors',
                desc: 'Three dedicated teachers, each specialists in their style, guiding you every step of the way.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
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
                    {feature.title}
                  </h4>
                  <p style={{ color: '#6B7280', fontSize: '0.875rem', lineHeight: '1.6', margin: 0 }}>
                    {feature.desc}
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
  const plans = [
    {
      name: 'Drop-in Class',
      price: '€15',
      period: 'per class',
      description: 'Perfect for trying us out or attending occasionally.',
      features: [
        'Access to one class',
        'All levels available',
        'No commitment required',
        'Pay at the studio',
      ],
      isFeatured: false,
      cta: 'Book a Class',
      href: '/classes',
    },
    {
      name: 'Monthly Membership',
      price: '€50',
      period: 'per month',
      description: 'Unlimited classes for dancers who are serious about progressing.',
      features: [
        'Unlimited classes per month',
        'All styles and levels',
        'Priority booking',
        'Best value for regular dancers',
      ],
      isFeatured: true,
      cta: 'Get Membership',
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
            Simple Pricing
          </p>
          <h2
            className="section-heading"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: '700',
              margin: '0 0 1rem',
            }}
          >
            Choose Your Plan
          </h2>
          <p style={{ color: '#6B7280', maxWidth: '400px', margin: '0 auto', lineHeight: '1.7' }}>
            No hidden fees. No long-term contracts. Just dance.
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
              key={plan.name}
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
                  Best Value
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
                  {plan.name}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', lineHeight: '1.6', margin: 0 }}>
                  {plan.description}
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
                  {plan.period}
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
                {plan.features.map((feature) => (
                  <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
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
                    <span style={{ color: '#d1d5db', fontSize: '0.9rem' }}>{feature}</span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: 'auto' }}>
                <Link
                  href={plan.href}
                  className={plan.isFeatured ? 'btn-primary' : 'btn-outline'}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function HomePage() {
  const upcomingClasses = await getUpcomingClasses()

  return (
    <>
      <HeroSection />
      <UpcomingClassesSection classes={upcomingClasses} />
      <AboutTeaserSection />
      <PricingSection />
    </>
  )
}
