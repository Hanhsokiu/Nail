'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/components/auth-provider'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

export function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const { user, isAdmin, isLoading } = useAuth()
    const supabase = createClient()
    const router = useRouter()

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: 'Gallery', href: '/gallery' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ]

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        setIsOpen(false)
        router.push('/')
        router.refresh()
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="font-serif text-2xl font-bold tracking-wider text-primary">
                        LUXURY NAIL
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium tracking-wide text-foreground/80 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {!isLoading && user && (
                        isAdmin ? (
                            <Link href="/admin/dashboard" className="text-sm font-medium tracking-wide text-primary hover:text-white transition-colors">Admin Panel</Link>
                        ) : (
                            <Link href="/profile" className="text-sm font-medium tracking-wide text-primary hover:text-white transition-colors">My Profile</Link>
                        )
                    )}

                    <div className="flex items-center gap-4 ml-4">
                        {!isLoading && user ? (
                            <Button variant="ghost" onClick={handleSignOut} className="font-semibold tracking-wide hover:text-primary">
                                Sign Out
                            </Button>
                        ) : (
                            <Button asChild variant="ghost" className="font-semibold tracking-wide hover:text-primary">
                                <Link href="/login">Sign In</Link>
                            </Button>
                        )}
                        <Button asChild className="font-semibold tracking-wide bg-primary text-primary-foreground hover:bg-primary/90">
                            <Link href="/booking">Book Now</Link>
                        </Button>
                    </div>
                </nav>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    {!isLoading && user && (
                        <Link href={isAdmin ? "/admin/dashboard" : "/profile"} className="text-sm font-medium text-primary">
                            {isAdmin ? 'Admin' : 'Profile'}
                        </Link>
                    )}
                    <button
                        className="p-2 text-primary"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-background border-b border-primary/20 p-4 flex flex-col gap-4 shadow-xl">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="px-4 py-2 text-lg font-medium text-foreground hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    {!isLoading && user ? (
                        <Button onClick={handleSignOut} variant="outline" className="w-full mt-2 border-primary text-primary">
                            Sign Out
                        </Button>
                    ) : (
                        <Button asChild variant="outline" className="w-full mt-2 border-primary text-primary">
                            <Link onClick={() => setIsOpen(false)} href="/login">Sign In</Link>
                        </Button>
                    )}
                    <Button asChild className="w-full mt-2 bg-primary text-primary-foreground">
                        <Link onClick={() => setIsOpen(false)} href="/booking">Book Now</Link>
                    </Button>
                </div>
            )}
        </header>
    )
}
