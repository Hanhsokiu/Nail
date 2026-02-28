"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { useState } from "react"

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <div className="flex-1 bg-background pt-10 pb-24">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Contact Us</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
                        We’d love to hear from you. Whether you have a question about our services or need help booking, our team is ready to assist.
                    </p>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="font-serif text-3xl font-semibold text-primary mb-6">Get In Touch</h2>
                            <p className="text-muted-foreground mb-8">
                                Reach out to us via phone or email, or drop by our salon to experience the luxury firsthand.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                                        <MapPin className="text-primary w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground text-lg">Location</h3>
                                        <p className="text-muted-foreground">123 Luxury Avenue, Suite 100<br />New York, NY 10001</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                                        <Phone className="text-primary w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground text-lg">Phone</h3>
                                        <p className="text-muted-foreground">(555) 123-4567</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                                        <Mail className="text-primary w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground text-lg">Email</h3>
                                        <p className="text-muted-foreground">hello@luxurynail.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                                        <Clock className="text-primary w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground text-lg">Hours</h3>
                                        <ul className="text-muted-foreground">
                                            <li>Mon - Fri: 9:00 AM - 8:00 PM</li>
                                            <li>Saturday: 10:00 AM - 6:00 PM</li>
                                            <li>Sunday: Closed</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-card p-8 md:p-12 rounded-2xl border border-primary/20 shadow-2xl">
                        <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">Send a Message</h2>

                        {submitted ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl">✉️</span>
                                </div>
                                <h3 className="text-xl font-semibold text-primary mb-2">Message Sent</h3>
                                <p className="text-muted-foreground">We will get back to you as soon as possible.</p>
                                <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-6 border-primary text-primary">
                                    Send Another
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                                    <Input required placeholder="Jane Doe" className="bg-background border-primary/20" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                                    <Input required type="email" placeholder="jane@example.com" className="bg-background border-primary/20" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                                    <textarea
                                        required
                                        placeholder="How can we help you today?"
                                        className="flex min-h-[150px] w-full rounded-md border border-primary/20 bg-background px-3 py-2 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 md:text-sm"
                                    />
                                </div>

                                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                                    Send Message
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
