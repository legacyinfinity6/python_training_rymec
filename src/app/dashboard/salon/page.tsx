import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { revalidatePath } from 'next/cache'

export default async function SalonDashboardPage() {
  const supabase = createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'salon_owner') {
    redirect('/')
  }

  const { data: salons } = await supabase
    .from('salons')
    .select('*')
    .eq('owner_id', user.id)

  const toggleAvailability = async (formData: FormData) => {
    'use server'
    const salonId = formData.get('salonId') as string
    const currentStatus = formData.get('currentStatus') as string
    const newStatus = currentStatus === 'Available' ? 'Busy' : 'Available'

    const supabase = createClient()
    await supabase
      .from('salons')
      .update({ availability_status: newStatus })
      .eq('id', salonId)

    revalidatePath('/dashboard/salon')
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Salons</h1>
        <Link href="/dashboard/salon/register">
          <Button>Register New Salon</Button>
        </Link>
      </div>

      {salons && salons.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {salons.map((salon) => (
            <Card key={salon.id}>
              <CardHeader>
                <CardTitle>{salon.name}</CardTitle>
                <CardDescription>{salon.address}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <p>
                    Status:{' '}
                    <span
                      className={`font-semibold ${
                        salon.availability_status === 'Available'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {salon.availability_status}
                    </span>
                  </p>
                  <form action={toggleAvailability}>
                    <input type="hidden" name="salonId" value={salon.id} />
                    <input
                      type="hidden"
                      name="currentStatus"
                      value={salon.availability_status}
                    />
                    <Button type="submit" variant="outline">
                      Toggle Status
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p>You have not registered any salons yet.</p>
          <Link href="/dashboard/salon/register" className="text-blue-600 hover:underline">
            Register your first salon to get started.
          </Link>
        </div>
      )}
    </div>
  )
}
