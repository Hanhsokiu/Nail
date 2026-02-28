import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const services = [
    {
        category: "Nail Care & Extensions",
        items: [
            { name: "Luxury Signature Manicure", duration: "60 min", price: "$65", desc: "Our signature treatment including exfoliation, deep tissue massage, and perfect polish." },
            { name: "Acrylic Full Set", duration: "90 min", price: "$85", desc: "Expertly sculpted extensions for dramatic length and durability." },
            { name: "Gel Polish Refresh", duration: "45 min", price: "$45", desc: "Quick but flawless gel application that lasts weeks." },
        ]
    },
    {
        category: "Spa Pedicures",
        items: [
            { name: "Aurora Spa Pedicure", duration: "75 min", price: "$90", desc: "The ultimate foot care experience with marine salts, mud mask, and hot stone massage." },
            { name: "Classic Pedicure", duration: "45 min", price: "$50", desc: "Essential foot care, scrub, shaping, and polish." },
        ]
    },
    {
        category: "Art & Enhancements",
        items: [
            { name: "Custom Nail Art (Per Finger)", duration: "15 min", price: "$5+", desc: "Intricate hand-painted designs or jewel applications." },
            { name: "French Tip Upgrade", duration: "15 min", price: "$15", desc: "Classic elegant white tips or modern colored variations." },
        ]
    }
]

export default function ServicesPage() {
    return (
        <div className="flex-1 bg-background pt-10 pb-24">
            <div className="container mx-auto px-4">

                <div className="text-center mb-16">
                    <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Our Services</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
                        Explore our curated menu of luxury treatments, designed to pamper and perfect.
                    </p>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="space-y-20 max-w-5xl mx-auto">
                    {services.map((section, idx) => (
                        <div key={idx} className="space-y-8">
                            <h2 className="font-serif text-3xl font-semibold text-primary border-b border-primary/20 pb-4">
                                {section.category}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {section.items.map((item, itemIdx) => (
                                    <Card key={itemIdx} className="bg-card border-primary/10 hover:border-primary/40 transition-colors">
                                        <CardContent className="p-6 flex flex-col h-full">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="font-bold text-lg text-foreground mb-1">{item.name}</h3>
                                                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                                                        <span className="inline-block w-4 h-4 rounded-full border border-primary/50 flex flex-col items-center justify-center text-[10px]">⏱</span>
                                                        {item.duration}
                                                    </span>
                                                </div>
                                                <span className="font-medium text-xl text-primary">{item.price}</span>
                                            </div>

                                            <p className="text-muted-foreground text-sm flex-1 mb-6">
                                                {item.desc}
                                            </p>

                                            <Button asChild variant="outline" className="w-full mt-auto border-primary text-primary hover:bg-primary/10 font-semibold tracking-wide">
                                                <Link href={`/booking?service=${encodeURIComponent(item.name)}`}>
                                                    Book This Service
                                                </Link>
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}
