import { Link } from 'react-router-dom';
import { ArrowRight, Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#050e17] pt-20 pb-10 border-t border-white/5 text-center md:text-left">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="flex flex-col items-center md:items-start">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="material-symbols-outlined text-3xl text-primary">crown</span>
                        <h3 className="text-white font-display text-lg tracking-widest">ROYAL ARABIAN</h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                        Redefining luxury hospitality with an embrace of heritage and modern opulence.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-display text-lg mb-6">Explore</h4>
                    <ul className="space-y-3 text-slate-400 text-sm">
                        <li><Link className="hover:text-primary transition-colors" to="/our-story">Our Story</Link></li>
                        <li><Link className="hover:text-primary transition-colors" to="/suites">Residences</Link></li>
                        <li><Link className="hover:text-primary transition-colors" to="/dining">Dining & Bars</Link></li>
                        <li><Link className="hover:text-primary transition-colors" to="/wellness">Wellness & Spa</Link></li>
                        <li><Link className="hover:text-primary transition-colors" to="/experiences">Events</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-display text-lg mb-6">Legal</h4>
                    <ul className="space-y-3 text-slate-400 text-sm">
                        <li><Link className="hover:text-primary transition-colors" to="/privacy-policy">Privacy Policy</Link></li>
                        <li><Link className="hover:text-primary transition-colors" to="/terms-of-service">Terms of Service</Link></li>
                        <li><Link className="hover:text-primary transition-colors" to="/accessibility">Accessibility</Link></li>
                        <li><Link className="hover:text-primary transition-colors" to="/sustainability">Sustainability</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-display text-lg mb-6">Stay Connected</h4>
                    <div className="flex justify-center md:justify-start gap-4 mb-6">
                        <a className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-secondary-dark transition-all" href="#">
                            <Twitter className="w-5 h-5" />
                        </a>
                        <a className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-secondary-dark transition-all" href="#">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-secondary-dark transition-all" href="#">
                            <Facebook className="w-5 h-5" />
                        </a>
                    </div>
                    <div className="bg-white/5 p-4 rounded text-center">
                        <p className="text-primary text-xs uppercase tracking-widest font-bold mb-1">Newsletter</p>
                        <div className="flex gap-2 mt-2">
                            <input className="bg-transparent border-b border-white/20 text-white text-xs w-full focus:ring-0 focus:border-primary placeholder-slate-500" placeholder="Email Address" type="email" />
                            <button className="text-white hover:text-primary">
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-slate-600 text-xs">© 2026 The Royal Arabian Mumbai. All rights reserved.</p>
                <div className="flex gap-4">
                    <span className="text-slate-600 text-xs uppercase tracking-widest">Designed for Opulence</span>
                </div>
            </div>
        </footer>
    );
}
