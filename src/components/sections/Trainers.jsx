import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram as Instagram, FaTwitter as Twitter } from 'react-icons/fa';

const trainers = [
    {
        id: 1,
        name: 'Arjun Kumar',
        specialty: 'Strength & Conditioning Coach',
        image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Rahul Menon',
        specialty: 'Personal Trainer',
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Sarah Thomas',
        specialty: 'Functional Fitness Coach',
        image: 'https://images.unsplash.com/photo-1609899517236-77a80a221f7e?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Vikram Raj',
        specialty: 'Body Transformation Coach',
        image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop'
    }
];

const Trainers = () => {
    return (
        <section id="trainers" className="py-24 bg-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm mb-2">
                        <span className="w-8 h-px bg-lime-400"></span>
                        Expert Coaching
                        <span className="w-8 h-px bg-lime-400"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                        Meet Our Trainers
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {trainers.map((trainer, index) => (
                        <motion.div
                            key={trainer.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative overflow-hidden"
                        >
                            <div className="aspect-[3/4] relative overflow-hidden">
                                <img
                                    src={trainer.image}
                                    alt={trainer.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>

                                {/* Socials */}
                                <div className="absolute top-4 right-4 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 flex flex-col gap-2">
                                    <a href="#" className="w-10 h-10 bg-lime-400 flex items-center justify-center text-zinc-950 hover:bg-white transition-colors">
                                        <Instagram className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-lime-400 flex items-center justify-center text-zinc-950 hover:bg-white transition-colors">
                                        <Twitter className="w-5 h-5" />
                                    </a>
                                </div>

                                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-2xl font-bold text-white uppercase mb-1">{trainer.name}</h3>
                                    <p className="text-lime-400 font-medium text-sm uppercase tracking-wide">{trainer.specialty}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Trainers;
