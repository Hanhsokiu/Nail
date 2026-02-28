import Image from 'next/image'

export default function AboutPage() {
    return (
        <div className="flex-1 bg-background pb-24">

            {/* Hero Section for About */}
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mb-20">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/hero_image.png"
                        alt="About Luxury Nail Salon"
                        fill
                        className="object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                </div>

                <div className="relative z-10 text-center px-4">
                    <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4 tracking-wide shadow-black drop-shadow-lg">
                        Our Story
                    </h1>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full shadow-lg" />
                </div>
            </section>

            <div className="container mx-auto px-4 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <h2 className="font-serif text-3xl font-bold text-primary">Redefining Nail Care</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Founded with a passion for artistry and a commitment to wellness, Luxury Nail represents the pinnacle of modern salon experiences. We believe that nail care is an essential self-care ritual, and our mission is to provide a sanctuary where you can truly unwind.
                        </p>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Our team of master technicians undergo rigorous training to stay at the forefront of nail trends and health standards. Using only premium, non-toxic products, we ensure your natural nails remain strong and beautiful while delivering flawless enhancements.
                        </p>
                        <div className="pt-6 border-t border-primary/20">
                            <h3 className="font-serif text-xl text-foreground mb-4">Our Core Values</h3>
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    <strong>Excellence:</strong> Precision in every detail.
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    <strong>Hygiene:</strong> Uncompromising sterilization standard.
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    <strong>Innovation:</strong> Constantly exploring new techniques.
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="relative h-[600px] rounded-2xl overflow-hidden border border-primary/20 shadow-2xl">
                        <Image
                            src="/images/manicure_image.png"
                            alt="Salon Owner / Workspace"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
