import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm mb-2">
                        <span className="w-8 h-px bg-lime-400"></span>
                        Get In Touch
                        <span className="w-8 h-px bg-lime-400"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                        Contact Us
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-zinc-950 p-8 sm:p-10 border border-zinc-800 relative"
                    >
                        {/* Aesthetic corner marks */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-lime-400"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-lime-400"></div>

                        <h3 className="text-2xl font-bold text-white uppercase mb-6">Drop Us A Message</h3>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2 uppercase">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-lime-400 transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2 uppercase">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-lime-400 transition-colors"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2 uppercase">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-lime-400 transition-colors"
                                    placeholder="johndoe@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2 uppercase">Your Message</label>
                                <textarea
                                    id="message"
                                    rows="4"
                                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-lime-400 transition-colors resize-none"
                                    placeholder="How can we help you achieve your goals?"
                                ></textarea>
                            </div>

                            <button
                                type="button"
                                className="w-full bg-lime-400 text-zinc-950 font-bold py-4 uppercase tracking-wider hover:bg-lime-500 transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info & Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-10"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-zinc-950 text-lime-400 flex items-center justify-center shrink-0 border border-zinc-800">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase mb-1">Visit Us</h4>
                                    <p className="text-zinc-400 text-sm">123 Fitness Avenue,<br />Chennai, Tamil Nadu</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-zinc-950 text-lime-400 flex items-center justify-center shrink-0 border border-zinc-800">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase mb-1">Call Us</h4>
                                    <p className="text-zinc-400 text-sm">+91 98765 43210</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-zinc-950 text-lime-400 flex items-center justify-center shrink-0 border border-zinc-800">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase mb-1">Email Us</h4>
                                    <p className="text-zinc-400 text-sm break-all">hello@ironvaultfitness.com</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-zinc-950 text-lime-400 flex items-center justify-center shrink-0 border border-zinc-800">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase mb-1">Hours</h4>
                                    <p className="text-zinc-400 text-sm">Mon-Sat: 5:30am - 10pm<br />Sun: 6am - 1pm</p>
                                </div>
                            </div>
                        </div>

                        {/* Embedded Map Placeholder (Styled as dark map) */}
                        <div className="w-full flex-1 min-h-[250px] bg-zinc-950 border border-zinc-800 relative overflow-hidden group">
                            {/* Replace with actual iframe in production */}
                            <div
                                className="absolute inset-0 opacity-40 grayscale mix-blend-luminosity hover:opacity-70 hover:mix-blend-normal transition-all duration-500 bg-cover bg-center"
                                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop")' }}
                            ></div>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="bg-zinc-950/90 text-lime-400 px-6 py-3 font-bold uppercase text-sm border border-lime-400/30 backdrop-blur-sm">
                                    Interactive Map Pin
                                </div>
                            </div>
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
