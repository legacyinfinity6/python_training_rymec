'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import Link from 'next/link'

// Define the type for a salon object
export type Salon = {
  id: string
  name: string
  address: string
  availability_status: string
  created_at: string
  owner_id: string
}

export default function SalonList({ initialSalons }: { initialSalons: Salon[] }) {
  const [salons, setSalons] = useState(initialSalons)
  const supabase = createClient()

  useEffect(() => {
    setSalons(initialSalons)
  }, [initialSalons])

  useEffect(() => {
    const channel = supabase
      .channel('realtime-salons')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'salons' },
        (_payload) => {
          // By default, Supabase real-time does not return the updated record.
          // You need to enable "Send full table changes" in your Supabase project settings for the `salons` table.
          // For this example, we will just refetch the whole list.
          // A more optimized approach would be to handle the specific event (INSERT, UPDATE, DELETE).
          const fetchSalons = async () => {
            const { data: updatedSalons } = await supabase.from('salons').select('*')
            if (updatedSalons) {
              setSalons(updatedSalons as Salon[])
            }
          }
          fetchSalons()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {salons.map((salon) => (
        <Link href={`/salon/${salon.id}`} key={salon.id}>
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <CardTitle>{salon.name}</CardTitle>
              <CardDescription>{salon.address}</CardDescription>
            </CardHeader>
            <CardContent>
              <span
                className={`px-2 py-1 text-sm rounded-full ${
                  salon.availability_status === 'Available'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {salon.availability_status}
              </span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
