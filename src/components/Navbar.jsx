import { Link } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';

export default function Navbar() {
    return (
        <div className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
            <header className="glass-panel border-b border-white/5 px-6 py-4 lg:px-12">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3">
                        <div className="size-8 text-primary">
                            <span className="material-symbols-outlined text-4xl">crown</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-white text-xl font-display font-bold tracking-wide leading-none">THE ROYAL ARABIAN</h1>
                            <span className="text-primary text-[10px] tracking-[0.2em] uppercase">Mumbai</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        <Link className="text-slate-200 hover:text-primary text-sm font-medium tracking-wide transition-colors" to="/suites">SUITES</Link>
                        <Link className="text-slate-200 hover:text-primary text-sm font-medium tracking-wide transition-colors" to="/dining">DINING</Link>
                        <Link className="text-slate-200 hover:text-primary text-sm font-medium tracking-wide transition-colors" to="/wellness">WELLNESS</Link>
                        <Link className="text-slate-200 hover:text-primary text-sm font-medium tracking-wide transition-colors" to="/experiences">EXPERIENCES</Link>
                        <Link className="text-slate-200 hover:text-primary text-sm font-medium tracking-wide transition-colors" to="/contact">CONTACT</Link>
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <button className="hidden md:flex items-center justify-center size-10 rounded-full border border-white/20 text-white hover:bg-white/10 hover:border-primary transition-all">
                            <Search className="w-5 h-5" />
                        </button>
                        <button className="bg-primary hover:bg-accent-gold text-secondary-dark px-6 py-2.5 rounded-none font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)]">
                            Book Your Stay
                        </button>
                        <button className="lg:hidden text-white">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </header>
        </div>
    );
}
