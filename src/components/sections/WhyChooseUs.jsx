import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

const benefits = [
    {
        id: 1,
        title: 'Certified Trainers',
        description: 'Learn from industry experts dedicated to helping you achieve your true potential.',
        icon: <Trophy className="w-10 h-10" />
    },
    {
        id: 2,
        title: 'Premium Equipment',
        description: 'Train with top-of-the-line machines and free weights in a world-class facility.',
        icon: <Sparkles className="w-10 h-10" />
    },
    {
        id: 3,
        title: 'Personalized Programs',
        description: 'Customized workout and nutrition plans designed specifically for your goals.',
        icon: <HeartPulse className="w-10 h-10" />
    },
    {
        id: 4,
        title: 'Supportive Community',
        description: 'Join a tribe of like-minded individuals focused on growth and discipline.',
        icon: <ShieldCheck className="w-10 h-10" />
    }
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
            {/* Background aesthetic */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-lime-400/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm mb-2">
                        <span className="w-8 h-px bg-lime-400"></span>
                        The Meta Advantage
                        <span className="w-8 h-px bg-lime-400"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                        Why Train With Us?
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={benefit.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-center group"
                        >
                            <div className="w-20 h-20 mx-auto bg-zinc-900 rounded-full flex items-center justify-center text-lime-400 mb-6 group-hover:bg-lime-400 group-hover:text-zinc-950 transition-colors duration-300 shadow-[0_0_30px_rgba(163,230,53,0.1)] group-hover:shadow-[0_0_40px_rgba(163,230,53,0.3)]">
                                {benefit.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 uppercase">{benefit.title}</h3>
                            <p className="text-zinc-400 leading-relaxed max-w-sm mx-auto">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
