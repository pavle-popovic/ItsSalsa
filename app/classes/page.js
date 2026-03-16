'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import ClassCard from '@/components/ClassCard'
import BookingModal from '@/components/BookingModal'
import { Calendar, RefreshCw } from 'lucide-react'

export default function ClassesPage() {
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedClass, setSelectedClass] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')

  const fetchClasses = async () => {
    setLoading(true)
    setError(null)
    try {
      const today = new Date().toISOString().split('T')[0]
      const { data, error: fetchError } = await supabase
        .from('classes')
        .select('*')
        .gte('date', today)
        .order('date', { ascending: true })
        .order('time', { ascending: true })

      if (fetchError) {
        throw fetchError
      }
      setClasses(data || [])
    } catch (err) {
      console.error('Error fetching classes:', err)
      setError('Failed to load classes. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchClasses()
  }, [])

  const handleBook = (classData) => {
    setSelectedClass(classData)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    // Refetch to get updated spots after booking
    fetchClasses()
  }

  const filters = [
    { id: 'all', label: 'All Classes' },
    { id: 'Beginner', label: 'Beginner' },
    { id: 'Intermediate', label: 'Intermediate' },
    { id: 'Advanced', label: 'Advanced' },
    { id: 'All Levels', label: 'All Levels' },
  ]

  const filteredClasses =
    activeFilter === 'all'
      ? classes
      : classes.filter((c) => c.level === activeFilter)

  const filterBtnStyle = (id) => ({
    padding: '0.5rem 1.125rem',
    borderRadius: '9999px',
    border: activeFilter === id ? '1px solid #D4820A' : '1px solid #2a2a2a',
    backgroundColor: activeFilter === id ? 'rgba(212, 130, 10, 0.1)' : 'transparent',
    color: activeFilter === id ? '#FAFAFA' : '#6B7280',
    fontSize: '0.8125rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontFamily: 'var(--font-inter), Inter, sans-serif',
  })

  return (
    <>
      {/* Page header */}
      <div
        style={{
          backgroundColor: '#080808',
          paddingTop: '8rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid #1a1a1a',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 70% 80% at 50% 0%, rgba(212, 130, 10, 0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', position: 'relative' }}>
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
            Schedule
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: '800',
              color: '#C9A84C',
              margin: '0 0 1rem',
              letterSpacing: '-0.01em',
            }}
          >
            Classes
          </h1>
          <p style={{ color: '#6B7280', fontSize: '1rem', maxWidth: '520px', lineHeight: '1.7' }}>
            All upcoming classes are listed below. Select a class and book your spot — payment is collected at
            the studio.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div style={{ backgroundColor: '#0d0d0d', minHeight: 'calc(100vh - 300px)', padding: '3rem 0 5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          {/* Filter bar */}
          <div
            style={{
              display: 'flex',
              gap: '0.625rem',
              flexWrap: 'wrap',
              marginBottom: '2.5rem',
              alignItems: 'center',
            }}
          >
            <span style={{ color: '#6B7280', fontSize: '0.8125rem', marginRight: '0.25rem' }}>Filter:</span>
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                style={filterBtnStyle(filter.id)}
                onMouseEnter={(e) => {
                  if (activeFilter !== filter.id) {
                    e.currentTarget.style.color = '#FAFAFA'
                    e.currentTarget.style.borderColor = '#4b5563'
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeFilter !== filter.id) {
                    e.currentTarget.style.color = '#6B7280'
                    e.currentTarget.style.borderColor = '#2a2a2a'
                  }
                }}
              >
                {filter.label}
              </button>
            ))}

            {/* Count badge */}
            {!loading && !error && (
              <span
                style={{
                  marginLeft: 'auto',
                  color: '#4b5563',
                  fontSize: '0.8125rem',
                }}
              >
                {filteredClasses.length} class{filteredClasses.length !== 1 ? 'es' : ''} found
              </span>
            )}
          </div>

          {/* Loading state */}
          {loading && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '5rem 0',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  border: '2px solid #2a2a2a',
                  borderTop: '2px solid #D4820A',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }}
              />
              <p style={{ color: '#4b5563', fontSize: '0.9rem' }}>Loading classes...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          )}

          {/* Error state */}
          {error && !loading && (
            <div
              style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                backgroundColor: '#1a1a1a',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                borderRadius: '0.875rem',
              }}
            >
              <p style={{ color: '#fca5a5', marginBottom: '1.5rem' }}>{error}</p>
              <button
                onClick={fetchClasses}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #2a2a2a',
                  color: '#FAFAFA',
                  padding: '0.625rem 1.25rem',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-inter), Inter, sans-serif',
                  transition: 'border-color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#D4820A')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#2a2a2a')}
              >
                <RefreshCw size={15} />
                Try Again
              </button>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && filteredClasses.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '5rem 2rem',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #2a2a2a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                }}
              >
                <Calendar size={28} style={{ color: '#4b5563' }} />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                  fontSize: '1.375rem',
                  color: '#FAFAFA',
                  marginBottom: '0.75rem',
                }}
              >
                {activeFilter === 'all' ? 'No Classes Scheduled' : `No ${activeFilter} Classes`}
              </h3>
              <p style={{ color: '#6B7280', marginBottom: '1.5rem' }}>
                {activeFilter === 'all'
                  ? 'There are no upcoming classes at the moment. Please check back soon.'
                  : 'No classes match this filter. Try selecting a different level.'}
              </p>
              {activeFilter !== 'all' && (
                <button
                  onClick={() => setActiveFilter('all')}
                  className="btn-outline"
                  style={{ cursor: 'pointer' }}
                >
                  View All Classes
                </button>
              )}
            </div>
          )}

          {/* Classes grid */}
          {!loading && !error && filteredClasses.length > 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {filteredClasses.map((cls) => (
                <ClassCard key={cls.id} classData={cls} onBook={handleBook} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Booking modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        selectedClass={selectedClass}
      />
    </>
  )
}
