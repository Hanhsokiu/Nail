import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { bookingId, serviceName, price, email } = body

        if (!bookingId || !serviceName || !price) {
            return NextResponse.json({ error: 'Missing required checkout fields' }, { status: 400 })
        }

        const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

        // Create Checkout Sessions from body params.
        const session = await stripe.checkout.sessions.create({
            ui_mode: 'hosted',
            customer_email: email,
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `Deposit for ${serviceName}`,
                            description: 'A 30% deposit is required to secure your appointment at Luxury Nail Salon.',
                        },
                        // Assuming price is a string like "$85". Extract number and calculate 30% deposit in cents
                        unit_amount: Math.round(parseInt(price.replace('$', '')) * 0.3 * 100),
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            metadata: {
                bookingId: bookingId, // Store booking ID in metadata to link when payment completes
            },
            success_url: `${origin}/booking?payment_status=success`,
            cancel_url: `${origin}/booking?payment_status=cancelled`,
        });

        // Save the payment intent ID in Supabase
        const { error } = await supabase
            .from('bookings')
            .update({
                payment_intent_id: session.payment_intent as string | null,
                payment_status: 'checkout_created'
            })
            .eq('id', bookingId)

        if (error) {
            console.error('Failed to link payment intent to booking', error)
        }

        return NextResponse.json({ url: session.url }, { status: 200 })

    } catch (err) {
        console.error('Stripe Checkout Error:', err)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
