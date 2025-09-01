'use client'

import { useState } from 'react'
import { CalendarIcon } from '@radix-ui/react-icons'
import { format } from 'date-fns'
import { initiateBooking } from '@/app/actions'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

export default function BookingForm({ salonId }: { salonId: string }) {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  // Hardcoded time slots for simplicity
  const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']

  const initiateBookingWithParams = initiateBooking.bind(
    null,
    salonId,
    date?.toISOString() || '',
    selectedTime || ''
  )

  return (
    <div className="mt-6 p-6 border rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Book Your Appointment</h2>
      <form action={initiateBookingWithParams}>
        <div className="grid gap-4">
          <div>
            <label className="font-semibold">Select Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={'outline'}
                  className={cn(
                    'w-full justify-start text-left font-normal mt-2',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div>
            <label className="font-semibold">Select Time</label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {timeSlots.map((time) => (
                <Button
                  key={time}
                  type="button"
                  variant={selectedTime === time ? 'default' : 'outline'}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full mt-4"
            disabled={!date || !selectedTime}
          >
            Book Now
          </Button>
        </div>
      </form>
    </div>
  )
}
