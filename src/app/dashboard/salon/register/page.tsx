import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default async function SalonRegistrationPage() {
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

  const registerSalon = async (formData: FormData) => {
    'use server'

    const name = formData.get('name') as string
    const address = formData.get('address') as string
    const supabase = createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      console.error('Error: No user found to register a salon.')
      return
    }

    const { error } = await supabase
      .from('salons')
      .insert({ name, address, owner_id: user.id })

    if (error) {
      console.error('Error registering salon:', error)
      return
    }

    redirect('/dashboard/salon')
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Register Your Salon</CardTitle>
          <CardDescription>
            Fill in the details below to add your salon to our platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={registerSalon}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Salon Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="The Glamour Spot"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  name="address"
                  placeholder="123 Beauty Ave, Suite 100"
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Register Salon
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
