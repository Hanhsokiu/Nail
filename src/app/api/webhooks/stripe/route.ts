import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabase } from '@/lib/supabase'
import Stripe from 'stripe'

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(req: Request) {
    try {
        const body = await req.text()
        const headersList = await headers()
        const signature = headersList.get('stripe-signature') as string

        let event: Stripe.Event

        try {
            event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
        } catch (err: any) {
            console.error(`Webhook Error: ${err.message}`)
            return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
        }

        // Handle the event
        if (event.type === 'checkout.session.completed') {
            const session = event.data.object as Stripe.Checkout.Session
            const bookingId = session.metadata?.bookingId

            if (bookingId) {
                // Update the booking status in Supabase
                const { error } = await supabase
                    .from('bookings')
                    .update({
                        payment_status: 'paid'
                    })
                    .eq('id', bookingId)

                if (error) {
                    console.error('Failed to update booking status on successful payment', error)
                }
            }
        }

        return NextResponse.json({ received: true }, { status: 200 })
    } catch (err) {
        console.error('Unhandled Webhook Error:', err)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
