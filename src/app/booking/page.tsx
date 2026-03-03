"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useMutation } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-provider"

const bookingSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Invalid email address." }),
    phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }),
    service: z.string().min(1, { message: "Please select a service." }),
    date: z.string().min(1, { message: "Please select a date." }),
    time: z.string().min(1, { message: "Please select a time." }),
    notes: z.string().optional(),
})

export default function BookingPage() {
    const [isSubmitted, setIsSubmitted] = useState(false)
    const { user } = useAuth()

    const form = useForm<z.infer<typeof bookingSchema>>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            service: "",
            date: "",
            time: "",
            notes: "",
        },
    })

    useEffect(() => {
        if (user && user.email) {
            form.setValue('email', user.email)
            form.setValue('name', user.email.split('@')[0])
        }
    }, [user, form])

    const priceMap: Record<string, string> = {
        'manicure': '$65',
        'pedicure': '$90',
        'acrylic': '$85',
    }

    const mutation = useMutation({
        mutationFn: async (newBooking: z.infer<typeof bookingSchema>) => {
            // 1. Create Booking in Supabase
            const bookingResponse = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newBooking)
            });
            if (!bookingResponse.ok) throw new Error('Failed to create booking');
            const { booking } = await bookingResponse.json();

            // 2. Create Stripe Checkout Session
            const checkoutResponse = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    bookingId: booking.id,
                    serviceName: priceMap[newBooking.service] ? newBooking.service : 'Unknown Service',
                    price: priceMap[newBooking.service] || '$0',
                    email: newBooking.email
                })
            });

            if (!checkoutResponse.ok) throw new Error('Failed to create checkout session');
            const { url } = await checkoutResponse.json();

            return { url };
        },
        onSuccess: (data) => {
            if (data.url) {
                // Redirect to Stripe Hosted Checkout
                window.location.href = data.url;
            } else {
                setIsSubmitted(true);
                form.reset();
            }
        }
    });

    function onSubmit(values: z.infer<typeof bookingSchema>) {
        mutation.mutate(values)
    }

    return (
        <div className="flex-1 bg-background pt-10 pb-24">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-12">
                    <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Book Appointment</h1>
                    <p className="text-muted-foreground text-lg">
                        Schedule your luxury escape. Please fill out the details below.
                    </p>
                </div>

                {isSubmitted ? (
                    <div className="bg-card p-12 rounded-2xl border border-primary/20 text-center space-y-6">
                        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-4xl">✨</span>
                        </div>
                        <h2 className="font-serif text-3xl font-bold text-primary">Request Received!</h2>
                        <p className="text-muted-foreground text-lg">
                            Thank you for choosing Luxury Nail. We will confirm your appointment shortly via email.
                        </p>
                        <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-8 border-primary text-primary hover:bg-primary/10">
                            Book Another Service
                        </Button>
                    </div>
                ) : (
                    <div className="bg-card p-8 md:p-12 rounded-2xl border border-primary/20 shadow-2xl">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-foreground">Full Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Jane Doe" className="bg-background border-primary/20 focus-visible:ring-primary" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-foreground">Phone Number</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="(555) 000-0000" className="bg-background border-primary/20 focus-visible:ring-primary" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-foreground">Email Address</FormLabel>
                                            <FormControl>
                                                <Input placeholder="jane@example.com" type="email" className="bg-background border-primary/20 focus-visible:ring-primary" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="service"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-foreground">Select Service</FormLabel>
                                            <FormControl>
                                                <select
                                                    className="flex h-10 w-full rounded-md border border-primary/20 bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                                                    {...field}
                                                >
                                                    <option value="">Choose a treatment...</option>
                                                    <option value="manicure">Luxury Signature Manicure</option>
                                                    <option value="pedicure">Aurora Spa Pedicure</option>
                                                    <option value="acrylic">Acrylic Full Set</option>
                                                </select>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <FormField
                                        control={form.control}
                                        name="date"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-foreground">Preferred Date</FormLabel>
                                                <FormControl>
                                                    <Input type="date" className="bg-background border-primary/20 focus-visible:ring-primary" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="time"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-foreground">Preferred Time</FormLabel>
                                                <FormControl>
                                                    <Input type="time" className="bg-background border-primary/20 focus-visible:ring-primary" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="notes"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-foreground">Special Requests</FormLabel>
                                            <FormControl>
                                                <textarea
                                                    placeholder="Let us know if you have any allergies or specific design ideas..."
                                                    className="flex min-h-[100px] w-full rounded-md border border-primary/20 bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <Button type="submit" size="lg" disabled={mutation.isPending} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg tracking-wide rounded-full">
                                    {mutation.isPending ? "Submitting..." : "Confirm Booking Request"}
                                </Button>
                            </form>
                        </Form>
                    </div>
                )}
            </div>
        </div>
    )
}
