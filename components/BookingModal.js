'use client'

import { useState, useEffect } from 'react'
import { X, Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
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

export default function BookingModal({ isOpen, onClose, selectedClass }) {
  const { t } = useLanguage()

  const BOOKING_TYPES = [
    {
      id: 'drop_in',
      label: t('booking.dropin_label'),
      price: '€15',
      description: t('booking.dropin_desc'),
    },
    {
      id: 'monthly',
      label: t('booking.monthly_label'),
      price: '€50',
      description: t('booking.monthly_desc'),
    },
  ]

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bookingType: 'drop_in',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('')

  // Reset form when modal opens/closes or class changes
  useEffect(() => {
    if (isOpen) {
      setFormData({ name: '', email: '', phone: '', bookingType: 'drop_in' })
      setErrors({})
      setSubmitStatus(null)
      setErrorMessage('')
    }
  }, [isOpen, selectedClass])

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = t('booking.error_name')
    if (!formData.email.trim()) {
      newErrors.email = t('booking.error_email_required')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('booking.error_email_invalid')
    }
    if (!formData.bookingType) newErrors.bookingType = t('booking.error_type')
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || null,
          classId: selectedClass.id,
          bookingType: formData.bookingType,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setSubmitStatus('success')
      } else {
        setSubmitStatus('error')
        setErrorMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      setSubmitStatus('error')
      setErrorMessage('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputStyle = {
    width: '100%',
    backgroundColor: '#111111',
    border: '1px solid #2a2a2a',
    color: '#FAFAFA',
    borderRadius: '0.5rem',
    padding: '0.75rem 1rem',
    fontSize: '0.9375rem',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    fontFamily: 'var(--font-inter), Inter, sans-serif',
  }

  const inputErrorStyle = {
    ...inputStyle,
    border: '1px solid #ef4444',
  }

  const labelStyle = {
    display: 'block',
    color: '#9ca3af',
    fontSize: '0.8125rem',
    fontWeight: '500',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
  }

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        style={{
          backgroundColor: '#111111',
          border: '1px solid #2a2a2a',
          borderRadius: '1rem',
          width: '100%',
          maxWidth: '520px',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          boxShadow: '0 24px 80px rgba(0, 0, 0, 0.7)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div
          style={{
            padding: '1.5rem',
            borderBottom: '1px solid #2a2a2a',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <p
              style={{
                color: '#D4820A',
                fontSize: '0.75rem',
                fontWeight: '600',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '0.25rem',
              }}
            >
              {t('booking.title')}
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                fontSize: '1.375rem',
                fontWeight: '700',
                color: '#FAFAFA',
                margin: 0,
              }}
            >
              {selectedClass?.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: '1px solid #2a2a2a',
              borderRadius: '0.375rem',
              color: '#6B7280',
              cursor: 'pointer',
              padding: '0.375rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'color 0.2s ease, border-color 0.2s ease',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#FAFAFA'
              e.currentTarget.style.borderColor = '#4b5563'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#6B7280'
              e.currentTarget.style.borderColor = '#2a2a2a'
            }}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Class info summary */}
        {selectedClass && (
          <div
            style={{
              margin: '1.25rem 1.5rem',
              padding: '1rem',
              backgroundColor: '#1a1a1a',
              borderRadius: '0.5rem',
              border: '1px solid #2a2a2a',
              display: 'flex',
              gap: '1.5rem',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={14} style={{ color: '#D4820A' }} />
              <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
                {formatDate(selectedClass.date)}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={14} style={{ color: '#D4820A' }} />
              <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
                {formatTime(selectedClass.time)}
              </span>
            </div>
          </div>
        )}

        {/* SUCCESS STATE */}
        {submitStatus === 'success' ? (
          <div style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
              }}
            >
              <CheckCircle size={36} style={{ color: '#4ade80' }} />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#FAFAFA',
                marginBottom: '0.75rem',
              }}
            >
              {t('booking.success_title')}
            </h3>
            <p style={{ color: '#9ca3af', lineHeight: '1.6', marginBottom: '0.5rem' }}>
              {t('booking.success_msg')}{' '}
              <strong style={{ color: '#FAFAFA' }}>{selectedClass?.title}</strong>
            </p>
            <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '2rem' }}>
              {t('booking.success_email')}{' '}
              <strong style={{ color: '#9ca3af' }}>{formData.email}</strong>.
            </p>
            <button
              onClick={onClose}
              className="btn-primary"
              style={{ margin: '0 auto' }}
            >
              {t('booking.success_close')}
            </button>
          </div>
        ) : (
          /* FORM STATE */
          <form onSubmit={handleSubmit} noValidate style={{ padding: '0 1.5rem 1.5rem' }}>
            {/* Error banner */}
            {submitStatus === 'error' && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  padding: '0.875rem 1rem',
                  backgroundColor: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  borderRadius: '0.5rem',
                  marginBottom: '1.25rem',
                }}
              >
                <AlertCircle size={16} style={{ color: '#ef4444', flexShrink: 0, marginTop: '1px' }} />
                <p style={{ color: '#fca5a5', fontSize: '0.875rem', margin: 0 }}>{errorMessage}</p>
              </div>
            )}

            {/* Name */}
            <div style={{ marginBottom: '1.125rem' }}>
              <label htmlFor="name" style={labelStyle}>{t('booking.name_label')}</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder={t('booking.name_placeholder')}
                style={errors.name ? inputErrorStyle : inputStyle}
                onFocus={(e) => {
                  if (!errors.name) {
                    e.target.style.borderColor = '#D4820A'
                    e.target.style.boxShadow = '0 0 0 2px rgba(212, 130, 10, 0.15)'
                  }
                }}
                onBlur={(e) => {
                  if (!errors.name) {
                    e.target.style.borderColor = '#2a2a2a'
                    e.target.style.boxShadow = 'none'
                  }
                }}
              />
              {errors.name && (
                <p style={{ color: '#ef4444', fontSize: '0.8125rem', marginTop: '0.375rem' }}>{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div style={{ marginBottom: '1.125rem' }}>
              <label htmlFor="email" style={labelStyle}>{t('booking.email_label')}</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t('booking.email_placeholder')}
                style={errors.email ? inputErrorStyle : inputStyle}
                onFocus={(e) => {
                  if (!errors.email) {
                    e.target.style.borderColor = '#D4820A'
                    e.target.style.boxShadow = '0 0 0 2px rgba(212, 130, 10, 0.15)'
                  }
                }}
                onBlur={(e) => {
                  if (!errors.email) {
                    e.target.style.borderColor = '#2a2a2a'
                    e.target.style.boxShadow = 'none'
                  }
                }}
              />
              {errors.email && (
                <p style={{ color: '#ef4444', fontSize: '0.8125rem', marginTop: '0.375rem' }}>{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="phone" style={labelStyle}>
                {t('booking.phone_label')}{' '}
                <span style={{ color: '#4b5563', textTransform: 'none', letterSpacing: 0, fontWeight: '400' }}>
                  {t('booking.phone_optional')}
                </span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t('booking.phone_placeholder')}
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#D4820A'
                  e.target.style.boxShadow = '0 0 0 2px rgba(212, 130, 10, 0.15)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#2a2a2a'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>

            {/* Booking type selection */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label style={labelStyle}>{t('booking.type_label')}</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {BOOKING_TYPES.map((type) => {
                  const isSelected = formData.bookingType === type.id
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, bookingType: type.id }))}
                      style={{
                        width: '100%',
                        padding: '1rem 1.125rem',
                        borderRadius: '0.5rem',
                        border: isSelected ? '1px solid #D4820A' : '1px solid #2a2a2a',
                        backgroundColor: isSelected ? 'rgba(212, 130, 10, 0.08)' : '#1a1a1a',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        transition: 'all 0.2s ease',
                        textAlign: 'left',
                        boxShadow: isSelected ? '0 0 0 1px rgba(212, 130, 10, 0.2)' : 'none',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div
                          style={{
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            border: isSelected ? '5px solid #D4820A' : '2px solid #4b5563',
                            backgroundColor: 'transparent',
                            flexShrink: 0,
                            transition: 'all 0.2s ease',
                          }}
                        />
                        <div>
                          <p
                            style={{
                              color: '#FAFAFA',
                              fontSize: '0.9375rem',
                              fontWeight: '600',
                              margin: '0 0 0.125rem',
                            }}
                          >
                            {type.label}
                          </p>
                          <p style={{ color: '#6B7280', fontSize: '0.8125rem', margin: 0 }}>
                            {type.description}
                          </p>
                        </div>
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                          fontSize: '1.25rem',
                          fontWeight: '700',
                          color: isSelected ? '#C9A84C' : '#6B7280',
                          flexShrink: 0,
                          transition: 'color 0.2s ease',
                        }}
                      >
                        {type.price}
                      </span>
                    </button>
                  )
                })}
              </div>
              {errors.bookingType && (
                <p style={{ color: '#ef4444', fontSize: '0.8125rem', marginTop: '0.375rem' }}>
                  {errors.bookingType}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
              }}
            >
              {isSubmitting ? t('booking.submitting') : t('booking.submit')}
            </button>

            <p style={{ color: '#4b5563', fontSize: '0.75rem', textAlign: 'center', marginTop: '0.875rem' }}>
              {t('booking.payment_note')}
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
