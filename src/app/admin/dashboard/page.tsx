export default function AdminDashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/50 text-transparent bg-clip-text font-serif">
                    Dashboard Overview
                </h1>
                <p className="text-muted-foreground mt-2">Welcome back. Here is what is happening today.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="bg-card p-6 rounded-xl border border-primary/20 shadow-sm">
                    <p className="text-sm font-medium text-muted-foreground mb-1">Today's Revenue</p>
                    <h3 className="text-2xl font-bold text-foreground">$1,250.00</h3>
                    <p className="text-xs text-green-500 mt-2 flex items-center gap-1">↑ 12% from yesterday</p>
                </div>

                <div className="bg-card p-6 rounded-xl border border-primary/20 shadow-sm">
                    <p className="text-sm font-medium text-muted-foreground mb-1">Total Bookings</p>
                    <h3 className="text-2xl font-bold text-foreground">24</h3>
                    <p className="text-xs text-primary mt-2">12 upcoming</p>
                </div>

                <div className="bg-card p-6 rounded-xl border border-primary/20 shadow-sm">
                    <p className="text-sm font-medium text-muted-foreground mb-1">New Customers</p>
                    <h3 className="text-2xl font-bold text-foreground">8</h3>
                    <p className="text-xs text-green-500 mt-2 flex items-center gap-1">↑ 4% this week</p>
                </div>

                <div className="bg-card p-6 rounded-xl border border-primary/20 shadow-sm">
                    <p className="text-sm font-medium text-muted-foreground mb-1">Pending Confirmation</p>
                    <h3 className="text-2xl font-bold text-yellow-500">5</h3>
                    <p className="text-xs text-muted-foreground mt-2">Requires action</p>
                </div>
            </div>

            <div className="bg-card p-8 rounded-xl border border-primary/20 shadow-sm min-h-[400px] flex items-center justify-center">
                <p className="text-muted-foreground italic">Chart integration coming soon...</p>
            </div>
        </div>
    )
}
