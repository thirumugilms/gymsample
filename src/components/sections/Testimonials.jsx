import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        text: "IRONVAULT completely changed the way I approach fitness. The trainers actually care about your progress.",
        author: "Karthik",
        role: "Member",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
        rating: 5
    },
    {
        id: 2,
        text: "The trainers, equipment and atmosphere are excellent. I've finally stayed consistent with my fitness journey.",
        author: "Priya",
        role: "Member",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
        rating: 5
    },
    {
        id: 3,
        text: "Joining this gym was the best decision. The functional training program is absolutely top-notch.",
        author: "Siddharth",
        role: "Member",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-zinc-900 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm mb-2">
                        <span className="w-8 h-px bg-lime-400"></span>
                        Member Reviews
                        <span className="w-8 h-px bg-lime-400"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                        What They Say
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((test, index) => (
                        <motion.div
                            key={test.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-zinc-950 p-8 border border-zinc-800 relative group"
                        >
                            <Quote className="absolute top-6 right-6 text-zinc-800 w-12 h-12 rotate-180 group-hover:text-lime-400/20 transition-colors" />

                            <div className="flex gap-1 mb-6">
                                {[...Array(test.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-lime-400 text-lime-400" />
                                ))}
                            </div>

                            <p className="text-zinc-300 italic mb-8 relative z-10">
                                "{test.text}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <img
                                    src={test.image}
                                    alt={test.author}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-lime-400"
                                />
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-wider">{test.author}</h4>
                                    <span className="text-lime-400 text-sm uppercase tracking-wide">{test.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
