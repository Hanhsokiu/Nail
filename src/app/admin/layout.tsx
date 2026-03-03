import Link from "next/link"
import { CalendarDays, LayoutDashboard, Settings, LogOut } from "lucide-react"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-background text-foreground">
            {/* Sidebar */}
            <aside className="w-64 border-r border-primary/20 bg-card hidden md:flex flex-col">
                <div className="p-6 border-b border-primary/20">
                    <h2 className="font-serif text-2xl font-bold text-primary tracking-wide">Admin Portal</h2>
                    <p className="text-xs text-muted-foreground mt-1">Luxury Nail Salon</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                        <span className="font-medium">Dashboard</span>
                    </Link>
                    <Link href="/admin/bookings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors">
                        <CalendarDays className="w-5 h-5" />
                        <span className="font-medium">Bookings</span>
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors">
                        <Settings className="w-5 h-5" />
                        <span className="font-medium">Settings</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-primary/20">
                    <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors">
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Mobile Header */}
                <header className="md:hidden flex items-center justify-between p-4 border-b border-primary/20 bg-card">
                    <h2 className="font-serif text-xl font-bold text-primary">Admin Portal</h2>
                </header>

                <div className="flex-1 overflow-y-auto p-6 md:p-10">
                    {children}
                </div>
            </main>
        </div>
    )
}
