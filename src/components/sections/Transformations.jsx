import React from 'react';
import { motion } from 'framer-motion';

const Transformations = () => {
    return (
        <section className="py-24 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm mb-2">
                        <span className="w-8 h-px bg-lime-400"></span>
                        Success Stories
                        <span className="w-8 h-px bg-lime-400"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                        Real People. Real Results.
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Main Transformation Feature */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 sm:gap-0 bg-zinc-900 border border-zinc-800 p-4"
                    >
                        <div className="w-full sm:w-1/2 aspect-square">
                            <img
                                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop"
                                alt="Before"
                                className="w-full h-full object-cover grayscale opacity-70"
                            />
                        </div>
                        <div className="w-full sm:w-1/2 aspect-square relative group">
                            <img
                                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop"
                                alt="After"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-zinc-950/60 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-lime-400 text-3xl font-extrabold mb-2">-12 KG</span>
                                <span className="text-white font-bold tracking-widest uppercase">16 Weeks</span>
                            </div>
                        </div>
                    </motion.div>

                    <div className="flex flex-col justify-center">
                        <div className="grid grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="bg-zinc-900 p-8 border-l-4 border-lime-400"
                            >
                                <div className="text-4xl font-extrabold text-white mb-2">-12 <span className="text-2xl text-lime-400">KG</span></div>
                                <div className="text-zinc-400 font-medium uppercase text-sm tracking-wide">Average Fat Loss</div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="bg-zinc-900 p-8 border-l-4 border-lime-400"
                            >
                                <div className="text-4xl font-extrabold text-white mb-2">+8 <span className="text-2xl text-lime-400">KG</span></div>
                                <div className="text-zinc-400 font-medium uppercase text-sm tracking-wide">Lean Muscle Gain</div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="bg-zinc-900 p-8 border-l-4 border-lime-400"
                            >
                                <div className="text-4xl font-extrabold text-white mb-2">16 <span className="text-2xl text-lime-400">Wks</span></div>
                                <div className="text-zinc-400 font-medium uppercase text-sm tracking-wide">Avg Program Time</div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="bg-zinc-900 p-8 border-l-4 border-lime-400"
                            >
                                <div className="text-4xl font-extrabold text-white mb-2">92<span className="text-2xl text-lime-400">%</span></div>
                                <div className="text-zinc-400 font-medium uppercase text-sm tracking-wide">Goal Achievement</div>
                            </motion.div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Transformations;
