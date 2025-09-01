import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircledIcon } from '@radix-ui/react-icons'

export default function BookingConfirmationPage() {
  return (
    <div className="container mx-auto p-4 flex flex-col items-center text-center">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8 mt-10">
        <CheckCircledIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600 mb-6">
          Your appointment has been successfully booked. You will receive a confirmation email shortly.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
          <Link href="/dashboard">
            <Button>View My Bookings</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
