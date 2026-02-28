import Link from 'next/link'
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'

export function Footer() {
    return (
        <footer className="bg-[#110C07] border-t border-primary/20 pt-16 pb-8">
            <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Brand section */}
                <div className="space-y-4 col-span-1 md:col-span-1">
                    <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-primary">
                        LUXURY NAIL
                    </Link>
                    <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                        Experience the ultimate in nail care and relaxation. We specialize in luxury treatments, custom art, and restorative care.
                    </p>
                    <div className="flex gap-4 pt-4">
                        <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all">
                            <Instagram className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all">
                            <Facebook className="h-5 w-5" />
                        </Link>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-4">
                    <h3 className="text-lg font-serif font-semibold text-foreground tracking-wide">Quick Links</h3>
                    <ul className="space-y-2">
                        {[
                            { name: 'Home', href: '/' },
                            { name: 'Services', href: '/services' },
                            { name: 'Gallery', href: '/gallery' },
                            { name: 'About Us', href: '/about' },
                            { name: 'Contact', href: '/contact' }
                        ].map((item) => (
                            <li key={item.name}>
                                <Link href={item.href} className="text-muted-foreground hover:text-primary text-sm transition-colors">
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div className="space-y-4">
                    <h3 className="text-lg font-serif font-semibold text-foreground tracking-wide">Services</h3>
                    <ul className="space-y-2">
                        {['Manicure', 'Pedicure', 'Nail Art', 'Nail Extensions', 'Spa Treatments'].map((item) => (
                            <li key={item}>
                                <Link href="/services" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                    <h3 className="text-lg font-serif font-semibold text-foreground tracking-wide">Contact</h3>
                    <ul className="space-y-4">
                        <li className="flex gap-3 text-muted-foreground text-sm">
                            <MapPin className="h-5 w-5 text-primary shrink-0" />
                            <span>123 Luxury Avenue, Suite 100<br />New York, NY 10001</span>
                        </li>
                        <li className="flex items-center gap-3 text-muted-foreground text-sm">
                            <Phone className="h-5 w-5 text-primary shrink-0" />
                            <span>(555) 123-4567</span>
                        </li>
                        <li className="flex items-center gap-3 text-muted-foreground text-sm">
                            <Mail className="h-5 w-5 text-primary shrink-0" />
                            <span>hello@luxurynail.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 mt-16 pt-8 border-t border-primary/10 text-center text-sm text-muted-foreground">
                © {new Date().getFullYear()} Luxury Nail Salon. All rights reserved.
            </div>
        </footer>
    )
}
