import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';

const CTA = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-lime-400">
            {/* Dynamic Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-black/20 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:w-3/5 text-center md:text-left"
                    >
                        <h2 className="text-5xl md:text-6xl font-extrabold text-zinc-950 uppercase tracking-tighter mb-4 leading-none">
                            Ready To <br /> Level Up?
                        </h2>
                        <p className="text-zinc-800 text-xl font-medium max-w-lg mx-auto md:mx-0">
                            Your strongest version is built one workout at a time. The only bad workout is the one that didn't happen.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:w-2/5 flex flex-col sm:flex-row md:flex-col gap-4 w-full"
                    >
                        <a
                            href="#contact"
                            className="bg-zinc-950 text-white hover:bg-zinc-800 px-8 py-5 flex items-center justify-center gap-2 font-bold uppercase tracking-wider transition-all hover:scale-105 shadow-xl text-center"
                        >
                            Book A Free Trial
                            <ArrowRight className="w-5 h-5" />
                        </a>
                        <a
                            href="https://wa.me/919876543210"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-transparent border-2 border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white px-8 py-5 flex items-center justify-center gap-2 font-bold uppercase tracking-wider transition-all text-center"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Chat On WhatsApp
                        </a>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default CTA;
