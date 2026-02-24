import { Link } from 'react-router-dom';
import { ChevronDown, PlayCircle, ArrowRight, Waves, Wine, MapPin, Phone, Mail } from 'lucide-react';
import heroMumbai from '../assets/images/hero-mumbai.jpg';
import lobbyElegant from '../assets/images/lobby-elegant.jpg';
import lobbyDetail from '../assets/images/lobby-detail.jpg';
import suitePresidential from '../assets/images/suite-presidential.jpg';
import suiteSignature from '../assets/images/suite-signature.jpg';
import suiteHeritage from '../assets/images/suite-heritage.jpg';
import infinityPool from '../assets/images/infinity-pool.jpg';
import diningSaffron from '../assets/images/dining-saffron.jpg';
import diningUmi from '../assets/images/dining-umi.jpeg';
import diningGoldbar from '../assets/images/dining-goldbar.jpg';
import testimonialUser from '../assets/images/testimonial-user.jpg';
import mapMumbai from '../assets/images/map-mumbai.jpg';

export default function Home() {
    return (
        <div className="flex flex-col">
            {/* Floating Booking Widget (Desktop) */}
            <div className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col gap-0 shadow-2xl glass-panel text-left rounded-l-xl overflow-hidden border-r-0 border-y border-l border-white/10 translate-x-[calc(100%-60px)] hover:translate-x-0 transition-transform duration-500 group">
                <div className="w-[60px] h-[300px] flex flex-col items-center justify-center py-6 gap-6 cursor-pointer bg-secondary-dark/80 group-hover:bg-transparent">
                    <span className="material-symbols-outlined text-primary -rotate-90">calendar_month</span>
                    <div className="-rotate-90 whitespace-nowrap text-white font-medium tracking-widest text-xs uppercase mt-4">Book Now</div>
                </div>
                <div className="w-[300px] p-6 absolute right-0 top-0 h-full -z-10 bg-secondary-dark flex flex-col justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                    <h3 className="text-white font-display text-xl text-left">Reserve Your Suite</h3>
                    <div className="space-y-3">
                        <input className="w-full bg-white/5 border border-white/10 rounded text-white text-sm px-3 py-2 focus:border-primary outline-none" type="date" />
                        <input className="w-full bg-white/5 border border-white/10 rounded text-white text-sm px-3 py-2 focus:border-primary outline-none" type="date" />
                        <select className="w-full bg-white/5 border border-white/10 rounded text-white text-sm px-3 py-2 focus:border-primary outline-none">
                            <option>1 Guest</option>
                            <option>2 Guests</option>
                            <option>Family</option>
                        </select>
                        <button className="w-full bg-primary text-secondary-dark font-bold py-2 uppercase tracking-wide text-xs hover:bg-white transition-colors">Check Availability</button>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 scale-105 motion-safe:animate-[pulse_10s_ease-in-out_infinite_alternate]" style={{ backgroundImage: `url(${heroMumbai})` }}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-secondary-dark/60 via-secondary-dark/30 to-secondary-dark/90 z-10"></div>
                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-6 mt-16">
                    <div className="flex items-center gap-4 text-primary/80 mb-2">
                        <div className="h-[1px] w-12 bg-primary"></div>
                        <span className="uppercase tracking-[0.3em] text-xs font-bold text-primary">The Jewel of the Queen&apos;s Necklace</span>
                        <div className="h-[1px] w-12 bg-primary"></div>
                    </div>
                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-medium leading-tight drop-shadow-lg">
                        Where Heritage <br />
                        <span className="italic text-primary font-serif">Meets Horizon</span>
                    </h1>
                    <p className="text-slate-200 text-lg md:text-xl font-light max-w-2xl leading-relaxed opacity-90">
                        Experience the pinnacle of Arabian hospitality in the heart of Mumbai. An iconic landmark redefining luxury living by the sea.
                    </p>
                    <div className="mt-8 flex flex-col md:flex-row gap-6">
                        <Link to="/suites" className="bg-primary flex items-center justify-center text-secondary-dark px-8 py-4 min-w-[180px] font-bold tracking-widest uppercase text-xs hover:bg-white transition-all duration-300">
                            View Suites
                        </Link>
                        <button className="border border-white/30 text-white px-8 py-4 min-w-[180px] font-bold tracking-widest uppercase text-xs hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center gap-2">
                            <PlayCircle className="w-5 h-5" />
                            Watch Film
                        </button>
                    </div>
                </div>
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/50">
                    <ChevronDown className="w-8 h-8" />
                </div>
            </section>

            {/* Welcome / Introduction */}
            <section className="bg-secondary-dark py-20 px-6 lg:px-24 relative overflow-hidden">
                {/* Abstract Pattern Background */}
                <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23d4af37\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h2 className="font-display text-4xl lg:text-5xl text-white leading-tight">
                            A Sanctuary of <br />
                            <span className="text-primary italic">Timeless Elegance</span>
                        </h2>
                        <div className="h-1 w-20 bg-primary"></div>
                        <p className="text-slate-300 leading-relaxed font-light text-lg">
                            Standing tall against the Mumbai skyline, The Royal Arabian is more than a hotel—it is a testament to the grand fusion of India&apos;s regal past and the futuristic vision of the Arabian Gulf. Every corner whispers stories of opulence, with marble imported from Italy and gold leaf detailing inspired by the palaces of Rajasthan.
                        </p>
                        <div className="grid grid-cols-2 gap-8 pt-4 border-t border-white/10">
                            <div>
                                <span className="block text-3xl font-display text-primary mb-1">350+</span>
                                <span className="text-xs uppercase tracking-widest text-slate-400">Luxury Rooms</span>
                            </div>
                            <div>
                                <span className="block text-3xl font-display text-primary mb-1">5</span>
                                <span className="text-xs uppercase tracking-widest text-slate-400">Michelin Concepts</span>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-[4/5] w-full rounded-sm overflow-hidden relative z-10">
                            <img alt="Lobby" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src={lobbyElegant} />
                        </div>
                        <div className="absolute -bottom-6 -left-6 w-2/3 aspect-video z-20 border-4 border-secondary-dark shadow-2xl">
                            <img alt="Detail" className="w-full h-full object-cover" src={lobbyDetail} />
                        </div>
                        <div className="absolute -top-4 -right-4 w-24 h-24 border border-primary/30 z-0"></div>
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 z-0 rounded-full blur-2xl"></div>
                    </div>
                </div>
            </section>

            {/* Luxury Suites Showcase */}
            <section className="py-24 bg-secondary-light relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-2 block">Accommodations</span>
                            <h2 className="font-display text-4xl text-white">Curated Private Sanctuaries</h2>
                        </div>
                        <Link className="text-white hover:text-primary transition-colors flex items-center gap-2 group" to="/suites">
                            <span className="text-sm uppercase tracking-widest border-b border-transparent group-hover:border-primary pb-1">View All Suites</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    {/* Horizontal Scroll Container */}
                    <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide">
                        {[
                            { type: 'Presidential', title: 'The Royal Maharaja Suite', desc: '3,500 sq. ft. of unadulterated luxury overlooking the Arabian Sea, featuring a private butler and plunge pool.', img: suitePresidential },
                            { type: 'Signature', title: 'Arabian Sea View Room', desc: "Wake up to the sound of waves. Floor-to-ceiling windows offer panoramic vistas of the Queen's Necklace.", img: suiteSignature },
                            { type: 'Heritage', title: 'Colonial Garden Suite', desc: "A tribute to Mumbai's history. Teak wood furniture, Persian rugs, and a private terrace garden.", img: suiteHeritage }
                        ].map((suite, idx) => (
                            <div key={idx} className="min-w-[320px] md:min-w-[400px] snap-center group relative h-[500px] cursor-pointer overflow-hidden">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${suite.img}')` }}></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-secondary-dark via-secondary-dark/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="text-primary text-xs uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">{suite.type}</div>
                                    <h3 className="text-2xl font-display text-white mb-2">{suite.title}</h3>
                                    <p className="text-slate-300 text-sm line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-200">{suite.desc}</p>
                                    <button className="text-white border border-white/30 px-4 py-2 text-xs uppercase tracking-widest hover:bg-white hover:text-secondary-dark transition-colors">Explore</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Infinity Pool & Experiences */}
            <section className="relative py-24 bg-background-light dark:bg-secondary-dark overflow-hidden">
                <div className="absolute right-0 top-0 h-full w-1/2 bg-[#0e2236] hidden lg:block"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-16">
                        {/* Image Side */}
                        <div className="relative h-[400px] lg:h-[600px] group overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: `url(${infinityPool})` }}></div>
                            <div className="absolute inset-0 bg-black/20"></div>
                        </div>
                        {/* Content Side */}
                        <div className="flex flex-col justify-center py-12 lg:py-0">
                            <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4">The Sky Deck</span>
                            <h2 className="font-display text-4xl lg:text-5xl text-white mb-6">Infinity Above The Sea</h2>
                            <p className="text-slate-300 text-lg mb-8 font-light">
                                Suspended 40 floors above the city, our infinity pool merges seamlessly with the Arabian Sea horizon. Enjoy sunset cocktails at the Sky Bar while the city lights begin to twinkle below.
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined text-primary">pool</span>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-display text-xl mb-1">Temperature Controlled</h4>
                                        <p className="text-slate-400 text-sm">Perfect swimming conditions year-round, day or night.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined text-primary">wine_bar</span>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-display text-xl mb-1">Sky Bar Service</h4>
                                        <p className="text-slate-400 text-sm">Curated mixology delivered right to your cabana.</p>
                                    </div>
                                </div>
                            </div>
                            <Link to="/wellness" className="mt-10 self-start text-primary border-b border-primary pb-1 uppercase tracking-widest text-xs font-bold hover:text-white hover:border-white transition-colors">
                                Discover Wellness
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Fine Dining Section */}
            <section className="py-24 bg-secondary-dark relative">
                <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                    <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-2 block">Gastronomy</span>
                    <h2 className="font-display text-4xl lg:text-5xl text-white">Culinary Masterpieces</h2>
                </div>
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: "Saffron & Spice", desc: "Authentic Royal Indian Cuisine", tag: "Michelin Star", img: diningSaffron },
                        { name: "Umi", desc: "Modern Japanese Omakase", tag: "Rooftop", img: diningUmi, offset: true },
                        { name: "The Gold Bar", desc: "Rare Whiskeys & Cigars", tag: "Live Jazz", img: diningGoldbar }
                    ].map((venue, idx) => (
                        <Link to="/dining" key={idx} className={`group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer ${venue.offset ? 'mt-0 md:-mt-12' : ''}`}>
                            <img alt={venue.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={venue.img} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity"></div>
                            <div className="absolute bottom-0 left-0 p-8 text-center w-full">
                                <h3 className="text-2xl font-display text-white italic mb-2">{venue.name}</h3>
                                <p className="text-slate-300 text-sm mb-4">{venue.desc}</p>
                                <span className="inline-block border border-primary/50 rounded-full px-3 py-1 text-[10px] text-primary uppercase tracking-widest">{venue.tag}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 relative overflow-hidden bg-secondary-dark/50" data-alt="Abstract blurry city lights background">
                <div className="absolute inset-0 bg-cover bg-fixed opacity-20 blur-sm" style={{ backgroundImage: `url(${lobbyDetail})` }}></div>
                <div className="max-w-5xl mx-auto px-6 relative z-10">
                    <div className="glass-panel p-8 md:p-12 rounded-xl text-center relative">
                        <span className="material-symbols-outlined text-6xl text-primary/30 absolute top-4 left-6">format_quote</span>
                        <div className="mb-8">
                            <div className="flex justify-center gap-1 text-primary mb-4">
                                {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined fill-current text-sm">star</span>)}
                            </div>
                            <p className="font-display text-2xl md:text-3xl text-white italic leading-relaxed">
                                "An absolute marvel. The attention to detail is reminiscent of the great palaces of old, yet the service is effortlessly modern. The Royal Arabian has set a new standard for luxury in Mumbai."
                            </p>
                        </div>
                        <div className="flex items-center justify-center gap-4">
                            <img alt="User" className="size-12 rounded-full border border-primary/50" src={testimonialUser} />
                            <div className="text-left">
                                <div className="text-white font-bold text-sm">Elena Rosetti</div>
                                <div className="text-primary text-xs uppercase tracking-wider">Luxury Travel Editor</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Map & Location */}
            <section className="h-[600px] relative w-full flex flex-col md:flex-row bg-secondary-dark">
                {/* Text Panel */}
                <div className="w-full md:w-1/3 bg-secondary-dark/95 p-12 flex flex-col justify-center z-10 relative border-r border-white/5">
                    <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4">Location</span>
                    <h2 className="font-display text-4xl text-white mb-6">The Heart of South Mumbai</h2>
                    <p className="text-slate-300 mb-8 font-light leading-relaxed">
                        Located on the iconic Marine Drive, just minutes from the Gateway of India and the bustling Colaba Causeway. We offer private chauffeured transfers from Chhatrapati Shivaji Maharaj International Airport.
                    </p>
                    <div className="space-y-4 text-slate-300 text-sm">
                        <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-primary" />
                            <span>Marine Drive, Nariman Point, Mumbai</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-primary" />
                            <span>+91 22 1234 5678</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-primary" />
                            <span>concierge@royalarabian.com</span>
                        </div>
                    </div>
                    <button className="mt-8 text-white border border-white/20 px-6 py-3 uppercase text-xs tracking-widest hover:bg-primary hover:text-secondary-dark hover:border-primary transition-all self-start">
                        Get Directions
                    </button>
                </div>
                {/* Map Image */}
                <div className="w-full md:w-2/3 relative h-full bg-slate-800 grayscale hover:grayscale-0 transition-all duration-700">
                    <img alt="Map of Mumbai" className="w-full h-full object-cover opacity-60" src={mapMumbai} />
                    {/* Pin */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                        <div className="bg-primary text-secondary-dark px-4 py-2 rounded shadow-lg font-bold text-xs mb-2 whitespace-nowrap animate-bounce">
                            We Are Here
                        </div>
                        <span className="material-symbols-outlined text-5xl text-primary drop-shadow-2xl">location_on</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
