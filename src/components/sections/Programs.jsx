import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BicepsFlexed, Flame, Dumbbell, UserCheck, Activity, Users } from 'lucide-react';

const programs = [
    {
        id: 1,
        name: 'Strength Training',
        description: 'Build raw power and strength with expert guidance and premium free weights.',
        icon: <Dumbbell className="w-8 h-8" />
    },
    {
        id: 2,
        name: 'Weight Loss',
        description: 'High-intensity workouts designed to burn fat and improve cardiovascular health.',
        icon: <Flame className="w-8 h-8" />
    },
    {
        id: 3,
        name: 'Muscle Building',
        description: 'Hypertrophy-focused training plans for maximum muscle growth and definition.',
        icon: <BicepsFlexed className="w-8 h-8" />
    },
    {
        id: 4,
        name: 'Personal Training',
        description: '1-on-1 coaching tailored specifically to your unique goals and fitness level.',
        icon: <UserCheck className="w-8 h-8" />
    },
    {
        id: 5,
        name: 'Functional Training',
        description: 'Improve everyday movement, balance, and agility with modern functional workouts.',
        icon: <Activity className="w-8 h-8" />
    },
    {
        id: 6,
        name: 'Group Fitness',
        description: 'High-energy group classes that keep you motivated and accountable.',
        icon: <Users className="w-8 h-8" />
    }
];

const Programs = () => {
    return (
        <section id="programs" className="py-24 bg-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm mb-2">
                        <span className="w-8 h-px bg-lime-400"></span>
                        Our Services
                        <span className="w-8 h-px bg-lime-400"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                        Training Programs
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((prog, index) => (
                        <motion.div
                            key={prog.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-zinc-950 border border-zinc-800 p-8 group hover:-translate-y-2 hover:border-lime-400/50 transition-all duration-300 relative overflow-hidden"
                        >
                            {/* Hover gradient effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-lime-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                            <div className="w-16 h-16 bg-zinc-900 flex items-center justify-center text-lime-400 mb-6 group-hover:scale-110 group-hover:bg-lime-400 group-hover:text-zinc-950 transition-all duration-300">
                                {prog.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-4 uppercase">{prog.name}</h3>
                            <p className="text-zinc-400 mb-8 leading-relaxed">
                                {prog.description}
                            </p>

                            <a href="#explore" className="inline-flex items-center gap-2 text-white group-hover:text-lime-400 font-bold uppercase tracking-wide text-sm transition-colors mt-auto">
                                Explore Program
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                            </a>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Programs;
