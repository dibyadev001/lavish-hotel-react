import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
    return (
        <div className="pt-24 bg-background-light dark:bg-background-dark min-h-screen">
            {/* Header */}
            <section className="py-16 text-center px-6">
                <span className="text-primary uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Get in Touch</span>
                <h1 className="font-display text-5xl lg:text-6xl text-slate-900 dark:text-white mb-6">Contact Us</h1>
                <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 font-light text-lg">
                    We invite you to reach out to our dedicated team. Whether you are planning a stay, organizing an event, or seeking dining reservations, we are at your service.
                </p>
            </section>

            {/* Contact Information & Form */}
            <section className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-2 gap-16">

                {/* Contact Details */}
                <div className="flex flex-col justify-center space-y-10">
                    <div>
                        <h2 className="text-3xl font-display text-slate-900 dark:text-white mb-8 border-b border-primary/20 pb-4 inline-block">Directory</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4 group">
                                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                                    <MapPin className="w-5 h-5 text-primary group-hover:text-secondary-dark transition-colors duration-300" />
                                </div>
                                <div>
                                    <h4 className="text-slate-900 dark:text-white font-bold mb-1 uppercase tracking-wider text-sm">Location</h4>
                                    <p className="text-slate-600 dark:text-slate-400">Marine Drive, Nariman Point<br />Mumbai, Maharashtra 400021<br />India</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                                    <Phone className="w-5 h-5 text-primary group-hover:text-secondary-dark transition-colors duration-300" />
                                </div>
                                <div>
                                    <h4 className="text-slate-900 dark:text-white font-bold mb-1 uppercase tracking-wider text-sm">Reservations</h4>
                                    <p className="text-slate-600 dark:text-slate-400">+91 22 1234 5678</p>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Available 24 Hours</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group">
                                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                                    <Mail className="w-5 h-5 text-primary group-hover:text-secondary-dark transition-colors duration-300" />
                                </div>
                                <div>
                                    <h4 className="text-slate-900 dark:text-white font-bold mb-1 uppercase tracking-wider text-sm">Email Inquiries</h4>
                                    <p className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors cursor-pointer">concierge@royalarabian.com</p>
                                    <p className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors cursor-pointer">events@royalarabian.com</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white dark:bg-secondary-light p-8 md:p-10 shadow-2xl rounded border border-slate-100 dark:border-white/5">
                    <h3 className="text-2xl font-display text-slate-900 dark:text-white mb-6">Send an Inquiry</h3>
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">First Name</label>
                                <input type="text" className="w-full bg-slate-50 dark:bg-secondary-dark border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors" placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Last Name</label>
                                <input type="text" className="w-full bg-slate-50 dark:bg-secondary-dark border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Email Address</label>
                            <input type="email" className="w-full bg-slate-50 dark:bg-secondary-dark border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Subject</label>
                            <select className="w-full bg-slate-50 dark:bg-secondary-dark border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                                <option>Room Reservations</option>
                                <option>Dining Reservations</option>
                                <option>Events & Weddings</option>
                                <option>General Inquiry</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Message</label>
                            <textarea rows="4" className="w-full bg-slate-50 dark:bg-secondary-dark border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="How may we assist you?"></textarea>
                        </div>

                        <button type="submit" className="w-full bg-primary hover:bg-accent-gold text-secondary-dark font-bold py-4 uppercase tracking-widest text-xs transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)] flex items-center justify-center gap-2">
                            <Send className="w-4 h-4" />
                            Send Message
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
}
