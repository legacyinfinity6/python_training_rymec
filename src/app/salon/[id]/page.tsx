import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import BookingForm from '@/app/components/BookingForm'

export default async function SalonDetailsPage({
  params,
}: {
  params: { id: string }
}) {
  const supabase = createClient()
  const { data: salon } = await supabase
    .from('salons')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!salon) {
    notFound()
  }

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">{salon.name}</h1>
        <p className="text-lg text-gray-600 mb-4">{salon.address}</p>
        <div className="flex items-center">
          <span className="text-lg font-semibold mr-2">Status:</span>
          <span
            className={`px-3 py-1 text-sm rounded-full ${
              salon.availability_status === 'Available'
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {salon.availability_status}
          </span>
        </div>
      </div>
      <BookingForm salonId={salon.id} />
    </div>
  )
}
