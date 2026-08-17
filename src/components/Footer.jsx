import React from 'react';
import { Dumbbell, MapPin, Phone, Mail } from 'lucide-react';
import { FaInstagram as Instagram, FaFacebookF as Facebook, FaYoutube as Youtube } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <a href="#home" className="flex items-center gap-2">
                            <Dumbbell className="h-8 w-8 text-lime-400" />
                            <span className="font-sans font-bold text-xl tracking-wider text-white">IRON<span className="text-lime-400">VAULT</span></span>
                        </a>
                        <p className="text-zinc-400 mt-4 font-medium italic">
                            "Train. Transform. Thrive."
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-lime-400 hover:text-zinc-950 transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-lime-400 hover:text-zinc-950 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-lime-400 hover:text-zinc-950 transition-colors">
                                <Youtube className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4 uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-3">
                            {['Home', 'About', 'Programs', 'Trainers', 'Membership', 'Testimonials'].map((link) => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase()}`} className="text-zinc-400 hover:text-lime-400 transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4 uppercase tracking-wider">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-zinc-400">
                                <MapPin className="h-5 w-5 text-lime-400 shrink-0 mt-0.5" />
                                <span>123 Fitness Avenue,<br />Chennai, Tamil Nadu</span>
                            </li>
                            <li className="flex items-center gap-3 text-zinc-400">
                                <Phone className="h-5 w-5 text-lime-400 shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3 text-zinc-400">
                                <Mail className="h-5 w-5 text-lime-400 shrink-0" />
                                <a href="mailto:hello@ironvaultfitness.com" className="hover:text-lime-400 transition-colors">
                                    hello@ironvaultfitness.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4 uppercase tracking-wider">Opening Hours</h3>
                        <ul className="space-y-3 text-zinc-400">
                            <li className="flex justify-between border-b border-zinc-800 pb-2">
                                <span>Mon - Sat</span>
                                <span className="font-medium text-white">5:30 AM - 10:00 PM</span>
                            </li>
                            <li className="flex justify-between border-b border-zinc-800 pb-2">
                                <span>Sunday</span>
                                <span className="font-medium text-white">6:00 AM - 1:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
                    <p className="text-zinc-500 text-sm">
                        © 2026 IronVault Fitness. All rights reserved.
                    </p>
                    <div className="flex gap-4 mt-4 md:mt-0 text-sm text-zinc-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
