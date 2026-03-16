'use client'

import { Instagram } from 'lucide-react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const teachers = [
  {
    name: 'Federico Molendi',
    title: 'Head Teacher & Artistic Director',
    initial: 'F',
    instagram: 'https://www.instagram.com/federico.molendi/',
    instagramHandle: '@federico.molendi',
    bio: 'Federico is the visionary behind It\'s Salsa Movement. With years of training and performing in Cuba and across Europe, he brings the authentic fire of Cuban salsa and the polished elegance of New York style to every lesson. Federico believes that salsa is not just a dance — it is a dialogue between partners, a celebration of culture, and a window to your inner rhythm. His classes are energetic, precise, and above all, joyful.',
    specialties: ['Cuban Salsa', 'New York On1', 'Choreography', 'Performance'],
  },
  {
    name: 'Pavle Popovic',
    title: 'Mambo & On2 Partnerwork Specialist',
    initial: 'P',
    instagram: 'https://www.instagram.com/pavlepopovic204/',
    instagramHandle: '@pavlepopovic204',
    extraLink: 'https://www.instagram.com/themamboguild/',
    extraLinkLabel: '@themamboguild',
    bio: 'Pavle specialises in the New York On2 style — the mambo-rooted salsa that pulses with jazz sophistication and precise musicality. Deeply influenced by the legendary instructors of the New York salsa scene, Pavle has developed a teaching method that makes the complex feel accessible. His focus is on fundamental connection, body mechanics, and hearing the clave within the music. Whether you are a beginner discovering On2 for the first time or an intermediate dancer refining your technique, Pavle\'s classes will transform how you move.',
    specialties: ['New York On2', 'Partnerwork', 'Musicality', 'Footwork & Shines'],
  },
  {
    name: 'Roberta Bagaglini',
    title: 'Lady Styling Teacher',
    initial: 'R',
    instagram: 'https://www.instagram.com/roberta_bagaglini/',
    instagramHandle: '@roberta_bagaglini',
    bio: 'Roberta brings grace, power, and soul to lady styling. Trained in Latin dance, contemporary movement, and body isolations, she has crafted a unique approach to feminine expression in salsa. Her classes focus on arm styling, body waves, hip movement, footwork, and the art of being fully present in your own body while dancing with a partner. Roberta\'s warm, encouraging teaching style makes every student feel confident and beautiful on the dance floor, regardless of experience level.',
    specialties: ['Lady Styling', 'Body Isolation', 'Arm Styling', 'Feminine Expression'],
  },
]

function TeacherCard({ teacher, index }) {
  const avatarColors = ['#D4820A', '#b86d08', '#8a5206']
  const avatarBg = avatarColors[index % avatarColors.length]

  return (
    <div
      style={{
        backgroundColor: '#1a1a1a',
        border: '1px solid #2a2a2a',
        borderRadius: '1rem',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(212, 130, 10, 0.4)'
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(212, 130, 10, 0.08)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#2a2a2a'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Card top: avatar + header info */}
      <div
        style={{
          padding: '2rem 2rem 1.5rem',
          borderBottom: '1px solid #2a2a2a',
          display: 'flex',
          gap: '1.25rem',
          alignItems: 'flex-start',
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            backgroundColor: avatarBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: `0 0 24px ${avatarBg}40`,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
              fontSize: '1.75rem',
              fontWeight: '700',
              color: '#FAFAFA',
              lineHeight: '1',
            }}
          >
            {teacher.initial}
          </span>
        </div>

        {/* Name + title */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3
            style={{
              fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
              fontSize: '1.25rem',
              fontWeight: '700',
              color: '#FAFAFA',
              margin: '0 0 0.375rem',
              lineHeight: '1.2',
            }}
          >
            {teacher.name}
          </h3>
          <p
            style={{
              color: '#C9A84C',
              fontSize: '0.8125rem',
              fontWeight: '500',
              letterSpacing: '0.04em',
              margin: 0,
            }}
          >
            {teacher.title}
          </p>
        </div>
      </div>

      {/* Bio */}
      <div style={{ padding: '1.5rem 2rem', flexGrow: 1 }}>
        <p
          style={{
            color: '#9ca3af',
            fontSize: '0.9rem',
            lineHeight: '1.8',
            margin: 0,
          }}
        >
          {teacher.bio}
        </p>
      </div>

      {/* Specialties */}
      <div style={{ padding: '0 2rem 1.5rem' }}>
        <p
          style={{
            color: '#4b5563',
            fontSize: '0.6875rem',
            fontWeight: '600',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          Specialties
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {teacher.specialties.map((s) => (
            <span
              key={s}
              style={{
                backgroundColor: 'rgba(212, 130, 10, 0.08)',
                border: '1px solid rgba(212, 130, 10, 0.2)',
                color: '#fca5a5',
                fontSize: '0.75rem',
                fontWeight: '500',
                padding: '0.25rem 0.625rem',
                borderRadius: '9999px',
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Instagram links */}
      <div
        style={{
          padding: '1rem 2rem',
          borderTop: '1px solid #2a2a2a',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}
      >
        <a
          href={teacher.instagram}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#6B7280',
            textDecoration: 'none',
            fontSize: '0.875rem',
            fontWeight: '500',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#C9A84C')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}
        >
          <Instagram size={16} />
          {teacher.instagramHandle}
        </a>
        {teacher.extraLink && (
          <a
            href={teacher.extraLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#6B7280',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#D4820A')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}
          >
            <Instagram size={16} />
            {teacher.extraLinkLabel}
            <span style={{ color: '#4b5563', fontSize: '0.75rem' }}>Online School</span>
          </a>
        )}
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <div
        style={{
          backgroundColor: '#080808',
          paddingTop: '8rem',
          paddingBottom: '4rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 70% 80% at 50% 0%, rgba(212, 130, 10, 0.09) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', position: 'relative' }}>
          <div style={{ maxWidth: '640px' }}>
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
              Our Team
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: '800',
                color: '#C9A84C',
                margin: '0 0 1.25rem',
                lineHeight: '1.1',
                letterSpacing: '-0.01em',
              }}
            >
              Meet Our Teachers
            </h1>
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
                fontSize: '1rem',
                lineHeight: '1.8',
                margin: 0,
              }}
            >
              It&apos;s Salsa Movement is built on the passion and expertise of three dedicated instructors. Together,
              they cover the full spectrum of salsa — from the roots of Cuban rhythm to the sophistication of New
              York style and the artistry of lady technique.
            </p>
          </div>
        </div>
      </div>

      {/* Teachers grid */}
      <section style={{ backgroundColor: '#0d0d0d', padding: '4rem 0 6rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '2rem',
            }}
          >
            {teachers.map((teacher, index) => (
              <TeacherCard key={teacher.name} teacher={teacher} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* School philosophy section */}
      <section style={{ backgroundColor: '#080808', padding: '5rem 0' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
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
            Our Philosophy
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: '700',
              color: '#C9A84C',
              margin: '0 0 1.5rem',
              lineHeight: '1.2',
            }}
          >
            Dance is a Language
          </h2>
          <div
            style={{
              width: '60px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
              margin: '0 auto 2rem',
            }}
          />
          <p
            style={{
              color: '#9ca3af',
              fontSize: '1.0625rem',
              lineHeight: '1.9',
              marginBottom: '1.5rem',
            }}
          >
            At It&apos;s Salsa Movement, we believe that dance transcends technique. Yes, we teach steps, timing, and connection — but above all, we help you find your own voice in the music. Salsa is a living tradition, passed from generation to generation in social dance halls from Havana to New York, and we are proud to carry it forward in Roma.
          </p>
          <p
            style={{
              color: '#6B7280',
              fontSize: '1rem',
              lineHeight: '1.9',
              marginBottom: '3rem',
            }}
          >
            Our classes are welcoming, our community is warm, and our door is open to anyone who feels the pull of the rhythm. You do not need experience, a partner, or any special talent — just curiosity and a willingness to move.
          </p>
          <Link href="/classes" className="btn-primary">
            Join a Class
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
