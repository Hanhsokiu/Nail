"use client"

import { useQuery } from "@tanstack/react-query"
import { createClient } from "@/utils/supabase/client"
import { useAuth } from "@/components/auth-provider"
import { format } from "date-fns"

type Booking = {
    id: string
    service: string
    booking_date: string
    booking_time: string
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
    payment_status: string
    created_at: string
}

export default function ProfilePage() {
    const { user, isLoading: isAuthLoading } = useAuth()
    const supabase = createClient()

    const { data: bookings, isLoading: isBookingsLoading } = useQuery({
        queryKey: ['my-bookings', user?.id],
        queryFn: async () => {
            if (!user) return []

            const { data, error } = await supabase
                .from('bookings')
                .select('*')
                // Initially try fetching by user_id if we update schema,
                // Alternatively, fetch by user's email since we collected it earlier.
                .eq('email', user.email)
                .order('created_at', { ascending: false })

            if (error) throw error
            return data as Booking[]
        },
        enabled: !!user
    })

    if (isAuthLoading || isBookingsLoading) {
        return <div className="flex-1 flex items-center justify-center p-24 text-muted-foreground animate-pulse">Loading profile...</div>
    }

    if (!user) {
        return <div className="flex-1 flex items-center justify-center p-24">Please log in to view your profile.</div>
    }

    return (
        <div className="flex-1 bg-background pt-10 pb-24">
            <div className="container mx-auto px-4 max-w-4xl">

                <div className="mb-12">
                    <h1 className="font-serif text-4xl font-bold text-foreground mb-2">My Profile</h1>
                    <p className="text-muted-foreground">Manage your account and view your appointment history.</p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {/* Sidebar / User Info */}
                    <div className="md:col-span-1 border border-primary/20 rounded-2xl p-6 bg-card h-fit">
                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-serif text-2xl mb-4">
                            {user.email?.charAt(0).toUpperCase()}
                        </div>
                        <h2 className="font-medium text-lg text-foreground truncate">{user.email}</h2>
                        <p className="text-sm text-muted-foreground mt-1">Valued Customer</p>
                    </div>

                    {/* Main Content / Bookings */}
                    <div className="md:col-span-2 space-y-6">
                        <h2 className="font-serif text-2xl font-bold text-foreground border-b border-primary/20 pb-4">Appointment History</h2>

                        {bookings && bookings.length > 0 ? (
                            <div className="space-y-4">
                                {bookings.map((booking) => (
                                    <div key={booking.id} className="border border-primary/20 rounded-xl p-5 bg-card/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div>
                                            <h3 className="font-semibold text-lg text-foreground">{booking.service}</h3>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                {format(new Date(booking.booking_date), 'MMMM do, yyyy')} at {booking.booking_time}
                                            </p>
                                        </div>
                                        <div className="flex sm:flex-col gap-2 items-end">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${booking.status === 'confirmed' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                                                    booking.status === 'completed' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                        booking.status === 'cancelled' ? 'bg-destructive/10 text-destructive border-destructive/20' :
                                                            'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                                                }`}>
                                                Booking: {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                            </span>
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${booking.payment_status === 'paid' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                    'bg-muted/10 text-muted-foreground border-muted/20'
                                                }`}>
                                                Deposit: {booking.payment_status === 'paid' ? 'Paid' : 'Pending'}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 border border-dashed border-primary/20 rounded-xl">
                                <p className="text-muted-foreground">You have no booking history yet.</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    )
}
