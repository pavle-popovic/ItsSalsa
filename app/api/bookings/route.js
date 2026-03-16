import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, phone, classId, bookingType } = body

    // Validate required fields
    if (!name || !email || !classId || !bookingType) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, email, classId, and bookingType are required.' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email address.' },
        { status: 400 }
      )
    }

    // Validate bookingType
    if (!['drop_in', 'monthly'].includes(bookingType)) {
      return NextResponse.json(
        { success: false, error: 'Invalid booking type. Must be drop_in or monthly.' },
        { status: 400 }
      )
    }

    // Fetch class to verify it exists and has spots
    const { data: classData, error: classError } = await supabaseAdmin
      .from('classes')
      .select('id, title, spots_total, spots_booked')
      .eq('id', classId)
      .single()

    if (classError || !classData) {
      return NextResponse.json(
        { success: false, error: 'Class not found.' },
        { status: 404 }
      )
    }

    const spotsRemaining = classData.spots_total - classData.spots_booked
    if (spotsRemaining <= 0) {
      return NextResponse.json(
        { success: false, error: 'This class is fully booked.' },
        { status: 409 }
      )
    }

    // Check if this email is already booked for this class
    const { data: existingBooking } = await supabaseAdmin
      .from('bookings')
      .select('id')
      .eq('class_id', classId)
      .eq('email', email.toLowerCase().trim())
      .eq('status', 'confirmed')
      .maybeSingle()

    if (existingBooking) {
      return NextResponse.json(
        { success: false, error: 'This email address is already registered for this class.' },
        { status: 409 }
      )
    }

    // Determine amount based on booking type
    const amount = bookingType === 'drop_in' ? 15.00 : 50.00

    // Insert booking
    const { data: booking, error: bookingError } = await supabaseAdmin
      .from('bookings')
      .insert([
        {
          class_id: classId,
          name: name.trim(),
          email: email.toLowerCase().trim(),
          phone: phone ? phone.trim() : null,
          booking_type: bookingType,
          amount,
          status: 'confirmed',
        },
      ])
      .select()
      .single()

    if (bookingError) {
      console.error('Booking insert error:', bookingError)
      return NextResponse.json(
        { success: false, error: 'Failed to create booking. Please try again.' },
        { status: 500 }
      )
    }

    // spots_booked is auto-incremented by a DB trigger on booking insert

    return NextResponse.json(
      {
        success: true,
        message: `Booking confirmed for ${classData.title}.`,
        booking: {
          id: booking.id,
          name: booking.name,
          email: booking.email,
          bookingType: booking.booking_type,
          amount: booking.amount,
          status: booking.status,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Unexpected error in bookings route:', error)
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
