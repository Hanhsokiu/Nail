import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog"

const galleryItems = [
    {
        src: '/images/nail_art_1.png',
        title: 'Gilded Almond Elegance',
        description: 'A sophisticated french tip variant featuring subtle gold foil accents on a neutral almond-shaped base.',
        technique: 'Hard Gel Extension',
        duration: '75 mins',
        price_estimate: '$75+',
    },
    {
        src: '/images/manicure_image.png',
        title: 'Classic Nude Sculpt',
        description: 'Perfectly sculpted long nude nails demonstrating our master-level shaping techniques and cuticle care.',
        technique: 'Acrylic Fill',
        duration: '60 mins',
        price_estimate: '$60+',
    },
    {
        src: '/images/pedicure_image.png',
        title: 'Botanical Spa Treatment',
        description: 'Our luxurious Aurora spa pedicure featuring flower petals, sea salt scrub, and an ultra-hydrating mud mask.',
        technique: 'Spa Pedicure',
        duration: '75 mins',
        price_estimate: '$90+',
    },
    {
        src: '/images/hero_image.png',
        title: 'Velvet Midnight',
        description: 'A deep, matte dark blue finish that screams luxury, paired with high-gloss accent nails.',
        technique: 'Gel Polish',
        duration: '45 mins',
        price_estimate: '$50+',
    },
    {
        src: '/images/nail_art_1.png',
        title: 'Crystal Clear Gems',
        description: 'Intricate crystal placement over a glass-like clear acrylic extension. Perfect for special events.',
        technique: 'Custom Art + Acrylic',
        duration: '90 mins',
        price_estimate: '$110+',
    },
    {
        src: '/images/manicure_image.png',
        title: 'Signature Minimalist',
        description: 'Clean, healthy natural nails with a sheer pink builder gel overlay for strength and shine.',
        technique: 'Builder In A Bottle',
        duration: '50 mins',
        price_estimate: '$55+',
    }
]

export default function GalleryPage() {
    return (
        <div className="flex-1 bg-background pt-10 pb-24">
            <div className="container mx-auto px-4 max-w-6xl">

                <div className="text-center mb-16">
                    <h1 className="font-serif text-5xl font-bold text-foreground mb-4">The Portfolio</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
                        A closer look at the craftsmanship, precision, and artistry behind every service at Luxury Nail.
                    </p>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryItems.map((item, idx) => (
                        <Dialog key={idx}>
                            <DialogTrigger asChild>
                                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-primary/20 group cursor-pointer bg-card">
                                    <Image
                                        src={item.src}
                                        alt={item.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <h3 className="text-white font-serif text-xl font-bold mb-1">{item.title}</h3>
                                        <p className="text-primary text-sm font-medium tracking-wide">View Details</p>
                                    </div>
                                </div>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl bg-card border border-primary/20 p-0 overflow-hidden rounded-2xl gap-0 [&>button]:text-foreground [&>button]:hover:bg-primary/10 [&>button]:right-4 [&>button]:top-4 [&>button]:bg-background/80 [&>button]:p-2 [&>button]:rounded-full">
                                <DialogTitle className="sr-only">{item.title} Details</DialogTitle>
                                <DialogDescription className="sr-only">Detailed description of {item.title}</DialogDescription>

                                <div className="grid grid-cols-1 md:grid-cols-2">
                                    {/* Left Image Column */}
                                    <div className="relative aspect-square md:aspect-auto md:h-[600px] w-full bg-black">
                                        <Image
                                            src={item.src}
                                            alt={item.title}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>

                                    {/* Right Content Column */}
                                    <div className="p-8 md:p-12 flex flex-col h-full overflow-y-auto">
                                        <div className="mb-2">
                                            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-4">
                                                {item.technique}
                                            </span>
                                        </div>
                                        <h2 className="font-serif text-3xl font-bold text-foreground mb-4">{item.title}</h2>

                                        <p className="text-muted-foreground text-lg leading-relaxed mb-8 flex-1">
                                            {item.description}
                                        </p>

                                        <div className="space-y-6 pt-6 border-t border-primary/20">
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-muted-foreground uppercase tracking-wide">Estimated Time</span>
                                                <span className="font-semibold text-foreground">{item.duration}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-muted-foreground uppercase tracking-wide">Starting At</span>
                                                <span className="font-serif text-2xl font-bold text-primary">{item.price_estimate}</span>
                                            </div>
                                        </div>

                                        <Button asChild className="w-full mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg py-6 rounded-full">
                                            <Link href="/booking">
                                                Book This Look
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>

            </div>
        </div>
    )
}
