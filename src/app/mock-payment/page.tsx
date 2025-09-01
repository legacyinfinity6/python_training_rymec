import { Button } from '@/components/ui/button'
import { confirmBooking } from '@/app/actions'

export default async function MockPaymentPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const salonId = searchParams.salonId as string
  const date = searchParams.date as string
  const time = searchParams.time as string

  // A real app would fetch salon details to show more info
  if (!salonId || !date || !time) {
    // Redirect if booking details are missing
    return (
      <div className="container mx-auto p-4 text-center">
        <h1 className="text-2xl font-bold text-red-600">Booking Error</h1>
        <p>Booking details are missing. Please try again.</p>
      </div>
    )
  }

  const confirmBookingWithParams = confirmBooking.bind(null, salonId, date, time)

  return (
    <div className="container mx-auto p-4 flex flex-col items-center">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 mt-10">
        <h1 className="text-2xl font-bold text-center mb-4">Confirm Your Booking</h1>
        <div className="space-y-4">
          <p><strong>Salon ID:</strong> {salonId}</p>
          <p><strong>Date:</strong> {new Date(date).toLocaleDateString()}</p>
          <p><strong>Time:</strong> {time}</p>
          <p className="text-lg font-semibold text-center mt-4">Total: $50.00 (Test Amount)</p>
        </div>
        <form action={confirmBookingWithParams} className="mt-6">
          <Button type="submit" className="w-full">
            Confirm Payment
          </Button>
        </form>
      </div>
    </div>
  )
}
