import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 bg-zinc-950 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="aspect-[4/5] relative">
                            <img
                                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop"
                                alt="Gym Facility"
                                className="object-cover w-full h-full rounded-sm shadow-2xl"
                            />
                            <div className="absolute inset-0 bg-lime-400/10 mix-blend-overlay"></div>
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-lime-400/10 border border-lime-400/20 -z-10 rounded-sm"></div>
                        <div className="absolute -top-6 -left-6 w-32 h-32 border border-zinc-800 -z-10 rounded-sm"></div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="mb-2 flex items-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm">
                            <span className="w-12 h-px bg-lime-400"></span>
                            About Ironvault
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 uppercase tracking-tight">
                            More Than Just <br /> A Gym
                        </h2>
                        <p className="text-zinc-400 mb-8 text-lg leading-relaxed">
                            IRONVAULT FITNESS is more than a gym. It's a place where ordinary routines become extraordinary results. From strength training to functional fitness, our facility is designed to help you train with purpose.
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-8 mb-10">
                            <div>
                                <h4 className="text-4xl font-extrabold text-white mb-2">5+</h4>
                                <p className="text-zinc-500 font-medium uppercase text-sm tracking-wide">Years Experience</p>
                            </div>
                            <div>
                                <h4 className="text-4xl font-extrabold text-white mb-2">500+</h4>
                                <p className="text-zinc-500 font-medium uppercase text-sm tracking-wide">Active Members</p>
                            </div>
                            <div>
                                <h4 className="text-4xl font-extrabold text-white mb-2">10+</h4>
                                <p className="text-zinc-500 font-medium uppercase text-sm tracking-wide">Certified Trainers</p>
                            </div>
                            <div>
                                <h4 className="text-4xl font-extrabold text-white mb-2">50+</h4>
                                <p className="text-zinc-500 font-medium uppercase text-sm tracking-wide">Weekly Classes</p>
                            </div>
                        </div>

                        <a href="#about-more" className="inline-block border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-zinc-950 px-8 py-4 font-bold tracking-wide transition-colors uppercase">
                            Learn More
                        </a>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
