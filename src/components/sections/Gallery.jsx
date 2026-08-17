import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram as Instagram } from 'react-icons/fa';

const Gallery = () => {
    const images = [
        { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop', span: 'col-span-1 row-span-1' },
        { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop', span: 'col-span-1 md:col-span-2 row-span-2' },
        { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop', span: 'col-span-1 row-span-1' },
        { src: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop', span: 'col-span-1 row-span-1' },
        { src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop', span: 'col-span-1 md:col-span-2 row-span-1' }
    ];

    return (
        <section className="py-24 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                    <div>
                        <div className="flex items-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm mb-2">
                            <span className="w-8 h-px bg-lime-400"></span>
                            Facility Tour
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                            Inside Ironvault
                        </h2>
                    </div>
                    <a href="#" className="hidden md:flex items-center gap-2 text-zinc-400 hover:text-lime-400 transition-colors uppercase font-bold text-sm tracking-wide mt-4 md:mt-0">
                        Follow our Instagram <Instagram className="w-5 h-5" />
                    </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[250px] gap-4">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative group overflow-hidden ${img.span}`}
                        >
                            <img
                                src={img.src}
                                alt={`Gym facility ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-lime-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay pointer-events-none"></div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Gallery;
