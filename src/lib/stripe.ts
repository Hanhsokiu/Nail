import 'server-only'
import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_12345', {
    apiVersion: '2026-02-25.clover' as any, // Bypass TS Error temporarily
    appInfo: {
        name: 'Luxury Nail Salon',
        version: '0.1.0',
    }
})
