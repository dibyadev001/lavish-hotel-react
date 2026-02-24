import { Link } from 'react-router-dom';
import wellnessSpa from '../assets/images/wellness-spa.jpg';
import infinityPool from '../assets/images/infinity-pool.jpg';
import { Sparkles, Dumbbell, Droplets, Leaf } from 'lucide-react';

export default function Wellness() {
    return (
        <div className="pt-24 bg-background-light dark:bg-background-dark min-h-screen">
            {/* Header */}
            <section className="py-16 text-center px-6 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-primary/5 blur-[100px] rounded-full z-0 pointer-events-none"></div>
                <div className="relative z-10">
                    <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Rejuvenation</span>
                    <h1 className="font-display text-5xl lg:text-6xl text-slate-900 dark:text-white mb-6">Wellness & Spa</h1>
                    <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 font-light text-lg">
                        Find your center in our urban sanctuary. Ancient Ayurvedic traditions meet modern wellness therapies to restore balance to mind, body, and spirit.
                    </p>
                </div>
            </section>

            {/* Spa Intro */}
            <section className="max-w-7xl mx-auto px-6 pb-24">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="w-full lg:w-1/2">
                        <div className="relative aspect-[4/5] rounded overflow-hidden shadow-2xl">
                            <img
                                src={wellnessSpa}
                                alt="Luxury Spa Treatment"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-secondary-dark/60 to-transparent"></div>
                            <div className="absolute bottom-10 left-10">
                                <span className="text-primary font-display text-3xl italic">The Jiva Spa</span>
                            </div>
                        </div>
                    </div>
                    <div className="w-full lg:w-1/2">
                        <h2 className="text-3xl lg:text-4xl font-display text-slate-900 dark:text-white mb-6">A Journey to Inner Harmony</h2>
                        <p className="text-slate-600 dark:text-slate-300 mb-8 font-light leading-relaxed text-lg">
                            Spread across 12,000 square feet, The Jiva Spa is a haven of tranquility featuring 10 treatment rooms, vitality pools, crystal steam rooms, and a traditional Hammam. Our master therapists customize every journey using bespoke organic blends.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                            <div className="flex gap-4">
                                <Leaf className="w-8 h-8 text-primary shrink-0" />
                                <div>
                                    <h4 className="text-slate-900 dark:text-white font-bold mb-2">Ayurvedic Therapies</h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">Authentic healing utilizing 5,000-year-old traditional Indian techniques.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Sparkles className="w-8 h-8 text-primary shrink-0" />
                                <div>
                                    <h4 className="text-slate-900 dark:text-white font-bold mb-2">Signature Massages</h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">Bespoke full-body treatments combining Swedish, Shiatsu, and Balinese methods.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Droplets className="w-8 h-8 text-primary shrink-0" />
                                <div>
                                    <h4 className="text-slate-900 dark:text-white font-bold mb-2">Hydrotherapy</h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">Thermal suites, ice fountains, and sensory showers to invigorate circulation.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Dumbbell className="w-8 h-8 text-primary shrink-0" />
                                <div>
                                    <h4 className="text-slate-900 dark:text-white font-bold mb-2">Fitness Center</h4>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">State-of-the-art Technogym equipment with panoramic ocean views.</p>
                                </div>
                            </div>
                        </div>
                        <button className="bg-primary hover:bg-accent-gold text-secondary-dark px-8 py-4 font-bold tracking-widest uppercase text-xs transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                            View Spa Menu
                        </button>
                    </div>
                </div>
            </section>

            {/* The Sky Deck Revisited */}
            <section className="bg-secondary-dark py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${infinityPool})` }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-dark via-secondary-dark/80 to-transparent"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Level 40</span>
                    <h2 className="font-display text-4xl lg:text-5xl text-white mb-8">The Infinity Pool</h2>
                    <p className="max-w-2xl mx-auto text-slate-300 font-light text-lg mb-12">
                        Swim seamlessly into the horizon in our temperature-controlled infinity pool. Relax in private cabanas with dedicated butler service, offering refreshing cold towels, chilled fruit, and curated mocktails throughout the day.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-white">
                        <div className="border border-white/20 p-6 backdrop-blur-sm bg-white/5 rounded">
                            <p className="text-2xl font-display text-primary mb-2">06:00</p>
                            <p className="text-xs uppercase tracking-widest">Opening Time</p>
                        </div>
                        <div className="border border-white/20 p-6 backdrop-blur-sm bg-white/5 rounded">
                            <p className="text-2xl font-display text-primary mb-2">22:00</p>
                            <p className="text-xs uppercase tracking-widest">Closing Time</p>
                        </div>
                        <div className="border border-white/20 p-6 backdrop-blur-sm bg-white/5 rounded">
                            <p className="text-2xl font-display text-primary mb-2">26°C</p>
                            <p className="text-xs uppercase tracking-widest">Temperature</p>
                        </div>
                        <div className="border border-white/20 p-6 backdrop-blur-sm bg-white/5 rounded">
                            <p className="text-2xl font-display text-primary mb-2">18+</p>
                            <p className="text-xs uppercase tracking-widest">Age Policy</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Yoga & Meditation */}
            <section className="py-24 max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-3xl lg:text-4xl font-display text-slate-900 dark:text-white mb-6">Sunrise Yoga & Meditation</h2>
                <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 mb-10 font-light text-lg">
                    Join our resident Yogi every morning on the Sky Deck for complimentary sunrise Hatha yoga and guided meditation sessions, accompanied by the gentle sound of the Arabian Sea.
                </p>
                <div className="flex justify-center gap-4">
                    <span className="border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm text-slate-600 dark:text-slate-300">Daily: 6:30 AM - 7:30 AM</span>
                    <span className="border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm text-slate-600 dark:text-slate-300">Complimentary for Guests</span>
                </div>
            </section>
        </div>
    );
}
