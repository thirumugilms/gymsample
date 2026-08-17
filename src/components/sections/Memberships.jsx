import React from 'react';
import { motion } from 'framer-motion';

const Memberships = () => {
    const plans = [
        {
            name: 'Basic',
            price: '₹999',
            period: '/month',
            features: [
                'Gym Access',
                'Locker Facility',
                'Basic Equipment Access'
            ],
            buttonText: 'Get Started',
            popular: false
        },
        {
            name: 'Pro',
            price: '₹1,499',
            period: '/month',
            features: [
                'Unlimited Gym Access',
                'Group Classes',
                'Fitness Assessment',
                'Diet Guidance'
            ],
            buttonText: 'Choose Pro',
            popular: true
        },
        {
            name: 'Elite',
            price: '₹2,499',
            period: '/month',
            features: [
                'Everything in Pro',
                'Personal Trainer',
                'Customized Workout Plan',
                'Nutrition Plan',
                'Monthly Progress Tracking'
            ],
            buttonText: 'Go Elite',
            popular: false
        }
    ];

    return (
        <section id="membership" className="py-24 bg-zinc-950 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 text-lime-400 font-bold uppercase tracking-wider text-sm mb-2">
                        <span className="w-8 h-px bg-lime-400"></span>
                        Pricing Plans
                        <span className="w-8 h-px bg-lime-400"></span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                        Membership Options
                    </h2>
                    <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
                        Plans can be customized based on your goals. Choose the perfect tier to start your transformation.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative flex flex-col p-8 bg-zinc-900 border ${plan.popular ? 'border-lime-400' : 'border-zinc-800'} transition-transform hover:-translate-y-2`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 bg-lime-400 text-zinc-950 text-xs font-bold px-3 py-1 uppercase tracking-wider -translate-y-1/2 translate-x-1/4 rotate-12 shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-white uppercase tracking-wide mb-2">{plan.name}</h3>
                            <div className="mb-8">
                                <span className="text-5xl font-extrabold text-white">{plan.price}</span>
                                <span className="text-zinc-400">{plan.period}</span>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <svg className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span className="text-zinc-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 text-sm font-bold uppercase tracking-widest transition-colors ${plan.popular ? 'bg-lime-400 text-zinc-950 hover:bg-lime-500' : 'bg-zinc-800 text-white hover:bg-zinc-700'}`}>
                                {plan.buttonText}
                            </button>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Memberships;
