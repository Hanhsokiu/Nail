import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, email, phone, service, date, time, notes } = body

        // 1. Validate data (Basic)
        if (!name || !email || !service || !date || !time) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        // 2. Insert into Supabase
        const { data, error } = await supabase
            .from('bookings')
            .insert([
                {
                    name,
                    email,
                    phone,
                    service,
                    booking_date: date,
                    booking_time: time,
                    notes,
                    status: 'pending' // pending, confirmed, cancelled
                }
            ])
            .select()

        if (error) {
            console.error('Supabase Insert Error:', error)
            return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
        }

        // 3. Return success
        return NextResponse.json({ success: true, booking: data[0] }, { status: 201 })

    } catch (err) {
        console.error('API Error:', err)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
