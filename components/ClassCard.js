'use client'

import { MapPin, Clock, User, Calendar, Users } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

function getLevelBadgeClass(level) {
  if (!level) return 'badge-all'
  const l = level.toLowerCase()
  if (l === 'beginner') return 'badge-beginner'
  if (l === 'intermediate') return 'badge-intermediate'
  if (l === 'advanced') return 'badge-advanced'
  return 'badge-all'
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

function formatTime(timeStr) {
  if (!timeStr) return ''
  const [hours, minutes] = timeStr.split(':')
  const h = parseInt(hours, 10)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const displayHour = h % 12 === 0 ? 12 : h % 12
  return `${displayHour}:${minutes} ${ampm}`
}

export default function ClassCard({ classData, onBook }) {
  const { t } = useLanguage()

  if (!classData) return null

  const {
    title,
    date,
    time,
    location,
    instructor,
    level,
    spots_total,
    spots_booked,
    description,
    duration_minutes,
  } = classData

  const spotsRemaining = (spots_total || 0) - (spots_booked || 0)
  const isFull = spotsRemaining <= 0
  const isAlmostFull = spotsRemaining > 0 && spotsRemaining < 5

  const spotsLabel = isFull
    ? t('card.fully_booked')
    : isAlmostFull
    ? `${t('card.only')} ${spotsRemaining} ${spotsRemaining === 1 ? t('card.spots_left') : t('card.spots_left_plural')}`
    : `${spotsRemaining} ${t('card.spots_available')}`

  return (
    <div
      style={{
        backgroundColor: '#1a1a1a',
        border: '1px solid #2a2a2a',
        borderRadius: '0.75rem',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(212, 130, 10, 0.4)'
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(212, 130, 10, 0.08)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#2a2a2a'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Red left border accent */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '3px',
          backgroundColor: '#D4820A',
          borderRadius: '3px 0 0 3px',
        }}
      />

      {/* Card content */}
      <div style={{ padding: '1.5rem', paddingLeft: '1.75rem', flexGrow: 1 }}>
        {/* Header row: title + level badge */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '0.75rem',
            marginBottom: '0.75rem',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
              fontSize: '1.125rem',
              fontWeight: '700',
              color: '#FAFAFA',
              margin: 0,
              lineHeight: '1.3',
            }}
          >
            {title}
          </h3>
          <span
            className={getLevelBadgeClass(level)}
            style={{
              fontSize: '0.6875rem',
              fontWeight: '600',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '0.25rem 0.625rem',
              borderRadius: '9999px',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {level || 'All Levels'}
          </span>
        </div>

        {/* Description */}
        {description && (
          <p
            style={{
              color: '#6B7280',
              fontSize: '0.875rem',
              lineHeight: '1.6',
              marginBottom: '1.25rem',
              margin: '0 0 1.25rem 0',
            }}
          >
            {description}
          </p>
        )}

        {/* Details grid */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.625rem',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <Calendar size={14} style={{ color: '#D4820A', flexShrink: 0 }} />
            <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>{formatDate(date)}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <Clock size={14} style={{ color: '#D4820A', flexShrink: 0 }} />
            <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
              {formatTime(time)}
              {duration_minutes && (
                <span style={{ color: '#6B7280' }}> &bull; {duration_minutes} min</span>
              )}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <MapPin size={14} style={{ color: '#D4820A', flexShrink: 0 }} />
            <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>{location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <User size={14} style={{ color: '#D4820A', flexShrink: 0 }} />
            <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>{instructor}</span>
          </div>
        </div>

        {/* Spots remaining */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <Users size={14} style={{ color: isFull ? '#ef4444' : isAlmostFull ? '#f97316' : '#6B7280', flexShrink: 0 }} />
          <span
            style={{
              fontSize: '0.8125rem',
              fontWeight: '500',
              color: isFull ? '#ef4444' : isAlmostFull ? '#f97316' : '#9ca3af',
            }}
          >
            {spotsLabel}
          </span>
        </div>

        {/* Spots progress bar */}
        <div
          style={{
            height: '3px',
            backgroundColor: '#2a2a2a',
            borderRadius: '9999px',
            overflow: 'hidden',
            marginBottom: '1.5rem',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${Math.min(((spots_booked || 0) / (spots_total || 1)) * 100, 100)}%`,
              backgroundColor: isFull ? '#ef4444' : isAlmostFull ? '#f97316' : '#D4820A',
              borderRadius: '9999px',
              transition: 'width 0.4s ease',
            }}
          />
        </div>
      </div>

      {/* Footer / Book button */}
      <div
        style={{
          padding: '1rem 1.75rem',
          borderTop: '1px solid #2a2a2a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <div>
          <span
            style={{
              fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
              fontSize: '1.125rem',
              fontWeight: '700',
              color: '#C9A84C',
            }}
          >
            &euro;15
          </span>
          <span style={{ color: '#6B7280', fontSize: '0.75rem', marginLeft: '0.25rem' }}>{t('card.drop_in')}</span>
        </div>

        <button
          onClick={() => !isFull && onBook && onBook(classData)}
          disabled={isFull}
          style={{
            backgroundColor: isFull ? 'transparent' : '#D4820A',
            color: isFull ? '#4b5563' : '#FAFAFA',
            border: isFull ? '1px solid #374151' : '1px solid #D4820A',
            borderRadius: '0.375rem',
            padding: '0.5rem 1.25rem',
            fontSize: '0.8125rem',
            fontWeight: '600',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            cursor: isFull ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            if (!isFull) {
              e.currentTarget.style.backgroundColor = '#b86d08'
              e.currentTarget.style.borderColor = '#b86d08'
              e.currentTarget.style.transform = 'translateY(-1px)'
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(212, 130, 10, 0.3)'
            }
          }}
          onMouseLeave={(e) => {
            if (!isFull) {
              e.currentTarget.style.backgroundColor = '#D4820A'
              e.currentTarget.style.borderColor = '#D4820A'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }
          }}
        >
          {isFull ? t('card.fully_booked') : t('card.book_now')}
        </button>
      </div>
    </div>
  )
}
