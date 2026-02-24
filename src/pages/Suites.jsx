import { Link } from 'react-router-dom';
import suitePresidential from '../assets/images/suite-presidential.jpg';
import suiteSignature from '../assets/images/suite-signature.jpg';
import suiteHeritage from '../assets/images/suite-heritage.jpg';
import { Wifi, Coffee, Wind, MonitorPlay, Bath, Star } from 'lucide-react';

export default function Suites() {
    const suites = [
        {
            id: "maharaja",
            type: 'Presidential',
            title: 'The Royal Maharaja Suite',
            desc: 'Our crown jewel. 3,500 sq. ft. of unadulterated luxury overlooking the Arabian Sea, featuring a private butler, gold-leaf ceilings, and a private plunge pool. Ideal for dignitaries and discerning travelers seeking the absolute pinnacle of privacy and opulence.',
            img: suitePresidential,
            size: '3,500 sq. ft.',
            view: 'Panoramic Ocean',
            bed: 'King Size',
            guests: 4
        },
        {
            id: "signature",
            type: 'Signature',
            title: 'Arabian Sea View Room',
            desc: "Wake up to the sound of waves. Floor-to-ceiling windows offer panoramic vistas of the Queen's Necklace. Elegantly appointed with bespoke Italian furnishings and a standalone soaking tub with ocean views.",
            img: suiteSignature,
            size: '850 sq. ft.',
            view: 'Ocean',
            bed: 'King / Twin',
            guests: 2
        },
        {
            id: "heritage",
            type: 'Heritage',
            title: 'Colonial Garden Suite',
            desc: "A tribute to Mumbai's history. Teak wood furniture, Persian rugs, and a private terrace garden. A sanctuary of peace amidst the bustling city, complete with 24-hour concierge service.",
            img: suiteHeritage,
            size: '1,200 sq. ft.',
            view: 'Private Garden',
            bed: 'King Size',
            guests: 2
        }
    ];

    return (
        <div className="pt-24 bg-background-light dark:bg-background-dark min-h-screen">
            {/* Header */}
            <section className="py-16 text-center px-6">
                <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Luxurious Stays</span>
                <h1 className="font-display text-5xl lg:text-6xl text-slate-900 dark:text-white mb-6">Suites & Residences</h1>
                <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 font-light text-lg">
                    Discover a collection of masterfully crafted sanctuaries, each designed to provide an unparalleled experience of comfort, elegance, and exclusivity.
                </p>
            </section>

            {/* Suites List */}
            <section className="max-w-7xl mx-auto px-6 pb-24 space-y-24">
                {suites.map((suite, index) => (
                    <div key={suite.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
                        {/* Image */}
                        <div className="w-full lg:w-3/5">
                            <div className="relative aspect-[16/10] overflow-hidden group rounded shadow-2xl">
                                <img
                                    src={suite.img}
                                    alt={suite.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="w-full lg:w-2/5 flex flex-col justify-center">
                            <span className="text-primary text-xs uppercase tracking-widest mb-2 font-bold">{suite.type}</span>
                            <h2 className="text-3xl lg:text-4xl font-display text-slate-900 dark:text-white mb-6">{suite.title}</h2>
                            <p className="text-slate-600 dark:text-slate-300 mb-8 font-light leading-relaxed">
                                {suite.desc}
                            </p>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="border-l border-primary/30 pl-4 py-1">
                                    <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Size</p>
                                    <p className="font-medium text-slate-800 dark:text-slate-200">{suite.size}</p>
                                </div>
                                <div className="border-l border-primary/30 pl-4 py-1">
                                    <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">View</p>
                                    <p className="font-medium text-slate-800 dark:text-slate-200">{suite.view}</p>
                                </div>
                                <div className="border-l border-primary/30 pl-4 py-1">
                                    <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Bed</p>
                                    <p className="font-medium text-slate-800 dark:text-slate-200">{suite.bed}</p>
                                </div>
                                <div className="border-l border-primary/30 pl-4 py-1">
                                    <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Occupancy</p>
                                    <p className="font-medium text-slate-800 dark:text-slate-200">Up to {suite.guests} Guests</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4 mb-10 text-slate-500 dark:text-slate-400">
                                <Wifi className="w-5 h-5" title="Free Wi-Fi" />
                                <Coffee className="w-5 h-5" title="Espresso Machine" />
                                <Wind className="w-5 h-5" title="Climate Control" />
                                <MonitorPlay className="w-5 h-5" title="Smart TV" />
                                <Bath className="w-5 h-5" title="Soaking Tub" />
                                <Star className="w-5 h-5" title="Premium Services" />
                            </div>

                            <button className="bg-primary hover:bg-accent-gold text-secondary-dark px-8 py-4 font-bold tracking-widest uppercase text-xs transition-all duration-300 self-start shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                                Check Availability
                            </button>
                        </div>
                    </div>
                ))}
            </section>

            {/* Inquiry Banner */}
            <section className="bg-secondary-dark py-16 px-6 text-center">
                <h3 className="text-3xl font-display text-white mb-4">Looking for something specific?</h3>
                <p className="text-slate-300 font-light mb-8 max-w-xl mx-auto">
                    Our reservations team is available 24/7 to help you find the perfect accommodation for your needs.
                </p>
                <Link to="/contact" className="inline-block border border-primary text-primary hover:bg-primary hover:text-secondary-dark px-8 py-3 text-xs uppercase tracking-widest font-bold transition-colors">
                    Contact Reservations
                </Link>
            </section>
        </div>
    );
}
