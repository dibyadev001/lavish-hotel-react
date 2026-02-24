import { Link } from 'react-router-dom';
import diningSaffron from '../assets/images/dining-saffron.jpg';
import diningUmi from '../assets/images/dining-umi.jpeg';
import diningGoldbar from '../assets/images/dining-goldbar.jpg';
import experiencesDining from '../assets/images/experiences-dining.jpg';

export default function Dining() {
    const restaurants = [
        {
            id: "saffron",
            name: "Saffron & Spice",
            desc: "Authentic Royal Indian Cuisine",
            longDesc: "Awarded a Michelin Star for its innovative yet profoundly traditional approach to Indian royal cuisine. The menu revives lost recipes from the kitchens of the Maharajas, presented with contemporary flair. Signature dishes include the 24-hour slow-cooked Dal Bukhara and the gold-dusted Raan-e-Sikandari.",
            img: diningSaffron,
            hours: "Dinner: 6:30 PM - 11:30 PM",
            dress: "Smart Elegant"
        },
        {
            id: "umi",
            name: "Umi",
            desc: "Modern Japanese Omakase",
            longDesc: "Located on the 41st floor rooftop, Umi offers an intimate Omakase experience with freshly flown-in seafood from Tokyo's Toyosu Market. Chef Kenjiro's minimalist creations are paired with an extensive collection of rare sakes and Japanese whiskies, set against the stunning backdrop of the Arabian Sea.",
            img: diningUmi,
            hours: "Lunch: 12:30 PM - 3:00 PM | Dinner: 7:00 PM - 12:00 AM",
            dress: "Smart Casual"
        },
        {
            id: "goldbar",
            name: "The Gold Bar",
            desc: "Rare Whiskeys & Cigars",
            longDesc: "An opulent enclave adorned with deep mahogany walls and Chesterfield leather sofas. The Gold Bar boasts one of the city's finest collections of rare single malts, classic cocktails, and premium Cuban cigars. Enjoy live jazz performances every weekend in this sophisticated speakeasy-style lounge.",
            img: diningGoldbar,
            hours: "4:00 PM - 1:30 AM",
            dress: "Smart Casual"
        }
    ];

    return (
        <div className="pt-24 bg-background-light dark:bg-background-dark min-h-screen">
            {/* Header */}
            <section className="py-16 text-center px-6">
                <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Dining & Bars</span>
                <h1 className="font-display text-5xl lg:text-6xl text-slate-900 dark:text-white mb-6">Culinary Masterpieces</h1>
                <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 font-light text-lg">
                    Embark on a gastronomic journey through our five award-winning restaurants and bars, where global flavors meet unparalleled artistry.
                </p>
            </section>

            {/* Restaurants List */}
            <section className="max-w-7xl mx-auto px-6 pb-24">
                {restaurants.map((venue, index) => (
                    <div key={venue.id} className={`flex flex-col md:flex-row gap-8 lg:gap-16 mb-24 last:mb-0 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                        {/* Image */}
                        <div className="w-full md:w-1/2">
                            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/3] overflow-hidden rounded group shadow-xl">
                                <img src={venue.img} alt={venue.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="w-full md:w-1/2 flex flex-col justify-center">
                            <span className="text-primary text-xs uppercase tracking-widest mb-2 font-bold">{venue.desc}</span>
                            <h2 className="text-4xl lg:text-5xl font-display text-slate-900 dark:text-white mb-6 italic">{venue.name}</h2>
                            <p className="text-slate-600 dark:text-slate-300 mb-8 font-light leading-relaxed text-lg">
                                {venue.longDesc}
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-4 border-b border-primary/20 pb-4">
                                    <span className="material-symbols-outlined text-primary">schedule</span>
                                    <div>
                                        <h4 className="text-slate-900 dark:text-white text-sm font-bold uppercase tracking-wider">Hours</h4>
                                        <p className="text-slate-500 dark:text-slate-400 text-sm">{venue.hours}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 border-b border-primary/20 pb-4">
                                    <span className="material-symbols-outlined text-primary">checkroom</span>
                                    <div>
                                        <h4 className="text-slate-900 dark:text-white text-sm font-bold uppercase tracking-wider">Dress Code</h4>
                                        <p className="text-slate-500 dark:text-slate-400 text-sm">{venue.dress}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button className="bg-primary hover:bg-accent-gold text-secondary-dark px-6 py-3 font-bold tracking-widest uppercase text-xs transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                                    Reserve Table
                                </button>
                                <button className="border border-slate-300 dark:border-white/30 text-slate-700 dark:text-white px-6 py-3 font-bold tracking-widest uppercase text-xs hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-300">
                                    View Menu
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* Private Dining Banner */}
            <section className="bg-secondary-dark relative py-20 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${experiencesDining})` }}></div>
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <span className="text-primary text-xs uppercase tracking-widest mb-4 block font-bold">Exclusive Experiences</span>
                    <h2 className="text-4xl md:text-5xl font-display text-white mb-6">Private Dining</h2>
                    <p className="text-slate-300 font-light mb-8 text-lg">
                        For celebrations that demand absolute exclusivity, we offer bespoke private dining rooms across all our signature restaurants, complete with customized menus and dedicated sommeliers.
                    </p>
                    <button className="border border-primary text-primary hover:bg-primary hover:text-secondary-dark px-8 py-3 text-xs uppercase tracking-widest font-bold transition-colors">
                        Inquire Now
                    </button>
                </div>
            </section>
        </div>
    );
}
