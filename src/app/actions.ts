'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function initiateBooking(
  salonId: string,
  date: string,
  time: string
) {
  const bookingDetails = new URLSearchParams({
    salonId,
    date,
    time,
  })
  redirect(`/mock-payment?${bookingDetails.toString()}`)
}

export async function confirmBooking(
  salonId: string,
  date: string,
  time: string
) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    // This should ideally be handled by middleware, but as a safeguard
    return redirect('/login')
  }

  // Combine date and time to create a valid timestamp
  const bookingTime = new Date(`${date.split('T')[0]}T${time}:00`)

  const { error } = await supabase.from('bookings').insert({
    salon_id: salonId,
    customer_id: user.id,
    booking_time: bookingTime.toISOString(),
  })

  if (error) {
    console.error('Error creating booking:', error)
    // You might want to redirect to an error page
    return redirect('/?error=booking-failed')
  }

  redirect('/booking-confirmation')
}
