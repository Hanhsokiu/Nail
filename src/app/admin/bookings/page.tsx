"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createClient } from "@/utils/supabase/client"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"

type Booking = {
    id: string
    name: string
    email: string
    phone: string
    service: string
    booking_date: string
    booking_time: string
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
    payment_status?: string
    created_at: string
}

export default function AdminBookingsPage() {
    const supabase = createClient()
    const queryClient = useQueryClient()

    const { data: bookings, isLoading } = useQuery({
        queryKey: ['admin-bookings'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('bookings')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            return data as Booking[]
        }
    })

    const updateStatusMutation = useMutation({
        mutationFn: async ({ id, status }: { id: string, status: string }) => {
            const response = await fetch(`/api/bookings/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            })
            if (!response.ok) throw new Error('Failed to update status')
            return response.json()
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-bookings'] })
        }
    })

    if (isLoading) {
        return <div className="text-muted-foreground animate-pulse flex h-full items-center justify-center">Loading bookings...</div>
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold font-serif text-primary">Manage Bookings</h1>
            </div>

            <div className="bg-card rounded-xl border border-primary/20 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase bg-primary/10 text-primary">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Client</th>
                                <th className="px-6 py-4 font-semibold">Service</th>
                                <th className="px-6 py-4 font-semibold">Date & Time</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-primary/10">
                            {bookings?.map((booking) => (
                                <tr key={booking.id} className="hover:bg-primary/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-semibold text-foreground">{booking.name}</div>
                                        <div className="text-muted-foreground text-xs mt-1">{booking.email}</div>
                                        <div className="text-muted-foreground text-xs">{booking.phone}</div>
                                    </td>
                                    <td className="px-6 py-4 text-foreground font-medium">
                                        {booking.service}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-foreground">{format(new Date(booking.booking_date), 'MMM dd, yyyy')}</div>
                                        <div className="text-muted-foreground">{booking.booking_time}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${booking.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                                booking.status === 'confirmed' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                                                    booking.status === 'completed' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                        'bg-destructive/10 text-destructive border-destructive/20'
                                            }`}>
                                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        {booking.status === 'pending' && (
                                            <Button
                                                size="sm"
                                                onClick={() => updateStatusMutation.mutate({ id: booking.id, status: 'confirmed' })}
                                                disabled={updateStatusMutation.isPending}
                                                className="bg-primary text-primary-foreground hover:bg-primary/90"
                                            >
                                                Confirm
                                            </Button>
                                        )}
                                        {booking.status === 'confirmed' && (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => updateStatusMutation.mutate({ id: booking.id, status: 'completed' })}
                                                disabled={updateStatusMutation.isPending}
                                                className="border-green-500 text-green-500 hover:bg-green-500/10"
                                            >
                                                Complete
                                            </Button>
                                        )}
                                        {(booking.status === 'pending' || booking.status === 'confirmed') && (
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => updateStatusMutation.mutate({ id: booking.id, status: 'cancelled' })}
                                                disabled={updateStatusMutation.isPending}
                                                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                            >
                                                Cancel
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {bookings?.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground italic">
                                        No bookings found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
