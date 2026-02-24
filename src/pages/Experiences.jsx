import { Link } from 'react-router-dom';
import experiencesHeritage from '../assets/images/experiences-heritage.jpg';
import experiencesDining from '../assets/images/experiences-dining.jpg';
import testimonialUser from '../assets/images/testimonial-user.jpg';
import { Map, Users, Star, Clock } from 'lucide-react';

export default function Experiences() {
    const experiences = [
        {
            id: "heritage-walk",
            title: "South Mumbai Heritage Walk",
            desc: "Explore the architectural marvels of colonial-era Bombay. Our expert historian guides you through the Gothic silhouettes of Victoria Terminus, the Art Deco facades of Marine Drive, and the historic Kala Ghoda arts district.",
            img: experiencesHeritage,
            duration: "3 Hours",
            type: "Cultural",
            highlights: ["Gateway of India", "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya", "Flora Fountain"]
        },
        {
            id: "yacht",
            title: "Sunset Luxury Yacht Cruise",
            desc: "Set sail on the Arabian Sea aboard our private luxury catamaran. Enjoy champagne and curated hors d'oeuvres as you watch the spectacular Mumbai sunset paint the skyline in hues of gold and crimson.",
            img: experiencesDining,
            duration: "2.5 Hours",
            type: "Leisure",
            highlights: ["Private Staff", "Premium Champagne", "Skyline Views"]
        },
        {
            id: "art-tour",
            title: "Bespoke Art & Gallery Tour",
            desc: "Gain exclusive access to Mumbai's thriving contemporary art scene. Mingle with gallery owners, visit private artist studios, and explore the vibrant street art of Bandra with our resident art curator.",
            img: testimonialUser,
            duration: "4 Hours",
            type: "Arts & Culture",
            highlights: ["Jehangir Art Gallery", "Private Studio Access", "Chauffeur Driven"]
        }
    ];

    return (
        <div className="pt-24 bg-background-light dark:bg-background-dark min-h-screen">
            {/* Header */}
            <section className="py-16 text-center px-6">
                <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Discover Mumbai</span>
                <h1 className="font-display text-5xl lg:text-6xl text-slate-900 dark:text-white mb-6">Curated Experiences</h1>
                <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 font-light text-lg">
                    Venture beyond the ordinary. Our Chief Concierge has designed a portfolio of highly exclusive, tailored experiences that unveil the true magic of the city.
                </p>
            </section>

            {/* Experiences Grid */}
            <section className="max-w-7xl mx-auto px-6 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {experiences.map((exp) => (
                        <div key={exp.id} className="group bg-white dark:bg-secondary-light rounded overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-white/5 flex flex-col">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={exp.img}
                                    alt={exp.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-secondary-dark/90 text-primary text-[10px] uppercase tracking-widest px-3 py-1 backdrop-blur-sm rounded-sm">
                                    {exp.type}
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-2xl font-display text-slate-900 dark:text-white mb-4">{exp.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                                    {exp.desc}
                                </p>

                                <div className="space-y-3 mb-8 pt-6 border-t border-slate-100 dark:border-white/10">
                                    <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 text-sm">
                                        <Clock className="w-4 h-4 text-primary" />
                                        <span>Duration: {exp.duration}</span>
                                    </div>
                                    <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm">
                                        <Star className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                        <span>Includes: {exp.highlights.join(' • ')}</span>
                                    </div>
                                </div>

                                <button className="w-full border border-primary text-primary hover:bg-primary hover:text-secondary-dark py-3 text-xs uppercase tracking-widest font-bold transition-colors mt-auto">
                                    Book Experience
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Concierge Banner */}
            <section className="bg-secondary-dark relative py-20 px-6 text-center">
                <div className="relative z-10 max-w-3xl mx-auto">
                    <div className="size-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-6">
                        <span className="material-symbols-outlined text-primary text-3xl">room_service</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display text-white mb-6">Create Your Own Itinerary</h2>
                    <p className="text-slate-300 font-light mb-8 text-lg">
                        Have a specific vision for your Mumbai stay? Our Les Clefs d'Or Concierge specializes in making the impossible, possible. From private helicopter transfers to securing tables at fully booked restaurants.
                    </p>
                    <button className="bg-primary hover:bg-accent-gold text-secondary-dark px-8 py-4 font-bold tracking-widest uppercase text-xs transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                        Contact Concierge
                    </button>
                </div>
            </section>
        </div>
    );
}
