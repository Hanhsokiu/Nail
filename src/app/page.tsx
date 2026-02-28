import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Sparkles, Heart, ShieldCheck, Clock } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* We will replace this src with the actual generated hero image later */}
          <Image
            src="/images/hero_image.png"
            alt="Luxury Nail Salon Interior"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 tracking-wide drop-shadow-lg">
            Elevate Your <span className="text-primary italic">Elegance</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light tracking-wide">
            Experience the pinnacle of luxury nail care. Indulge in bespoke treatments, premium artistry, and a serene atmosphere designed exclusively for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-full">
              <Link href="/booking">Book an Appointment</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 font-semibold px-8 py-6 text-lg rounded-full">
              <Link href="/services">View Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories / Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">Our Signature Services</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Luxury Manicure', desc: 'Complete hand and nail rejuvenation featuring premium exfoliation, massage, and expert polish application.', img: '/images/manicure_image.png' },
              { title: 'Spa Pedicure', desc: 'A restorative treatment for feet and legs, including a soothing soak, callus removal, and a deeply relaxing massage.', img: '/images/manicure_image.png' },
              { title: 'Custom Nail Art', desc: 'Bespoke designs created by our master artists, ranging from elegant minimalism to intricate jewels and patterns.', img: '/images/manicure_image.png' },
            ].map((service, idx) => (
              <Card key={idx} className="bg-card border-primary/10 overflow-hidden group hover:border-primary/50 transition-colors duration-300">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <h3 className="absolute bottom-4 left-6 font-serif text-2xl font-semibold text-primary">{service.title}</h3>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                  <Link href={`/services`} className="text-primary font-medium tracking-wide flex items-center gap-2 hover:gap-4 transition-all uppercase text-sm">
                    Discover More <span>→</span>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-card border-y border-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Why Choose <span className="text-primary italic">Us</span>?</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                We believe that nail care is more than just a routine—it's a ritual. Our expertly trained technicians use only the finest non-toxic products to ensure your natural nails remain healthy, strong, and beautiful.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: Sparkles, title: 'Premium Products', desc: 'We source only top-tier, luxury polishes and treatments.' },
                  { icon: ShieldCheck, title: 'Hygiene First', desc: 'Medical-grade sterilization for all tools and stations.' },
                  { icon: Heart, title: 'Expert Care', desc: 'Highly trained professionals dedicated to nail health.' },
                  { icon: Clock, title: 'Relaxing Vibe', desc: 'A serene atmosphere to help you escape the everyday.' },
                ].map((feature, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[600px] rounded-2xl overflow-hidden border border-primary/20">
              <Image
                src="/images/manicure_image.png"
                alt="Quality Assurance"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Ready for your luxury experience?</h2>
          <p className="text-muted-foreground text-xl mb-10 max-w-2xl mx-auto">
            Secure your spot with our highly sought-after nail artists. We recommend booking in advance.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-8 text-xl rounded-full shadow-xl shadow-primary/20">
            <Link href="/booking">Schedule Now</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
