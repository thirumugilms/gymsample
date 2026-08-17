import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop")' }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/40"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight uppercase leading-[1.1] mb-6">
                            Build Your <br />
                            <span className="text-lime-400">Strongest Self.</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed">
                            Train harder. Move better. Become stronger. Join a community built around discipline, consistency, and results.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 mb-12"
                    >
                        <a href="#join" className="bg-lime-400 hover:bg-lime-500 text-zinc-950 px-8 py-4 rounded-none font-bold tracking-wide transition-all uppercase text-center transform hover:-translate-y-1">
                            Start Your Journey
                        </a>
                        <a href="#membership" className="bg-transparent border-2 border-white hover:border-lime-400 hover:text-lime-400 text-white px-8 py-4 rounded-none font-bold tracking-wide transition-all uppercase text-center transform hover:-translate-y-1">
                            View Memberships
                        </a>
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm md:text-base font-medium text-zinc-400 border-t border-zinc-800 pt-6"
                    >
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-lime-400"></span>
                            500+ Members
                        </div>
                        <div className="hidden sm:block w-px h-4 bg-zinc-800"></div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-lime-400"></span>
                            10+ Expert Trainers
                        </div>
                        <div className="hidden sm:block w-px h-4 bg-zinc-800"></div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-lime-400"></span>
                            7 Days Open
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
