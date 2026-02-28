import Image from 'next/image'

const galleryImages = [
    '/images/manicure_image.png',
    '/images/hero_image.png',
    '/images/manicure_image.png',
    '/images/hero_image.png',
    '/images/manicure_image.png',
    '/images/hero_image.png',
]

export default function GalleryPage() {
    return (
        <div className="flex-1 bg-background pt-10 pb-24">
            <div className="container mx-auto px-4">

                <div className="text-center mb-16">
                    <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Our Gallery</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
                        A showcase of our finest work, blending classic elegance with modern artistry.
                    </p>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {galleryImages.map((src, idx) => (
                        <div key={idx} className="relative aspect-square overflow-hidden rounded-xl border border-primary/20 group">
                            <Image
                                src={src}
                                alt={`Gallery image ${idx + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <span className="text-primary font-serif font-bold tracking-widest uppercase border border-primary px-6 py-2 bg-black/50 backdrop-blur-sm">
                                    View
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}
