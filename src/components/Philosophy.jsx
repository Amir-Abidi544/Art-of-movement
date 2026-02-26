import React from 'react';
import { motion } from 'framer-motion';

const philosophyPoints = [
    "Tailored practices suitable for all levels, from beginners to advanced practitioners.",
    "Deep focus on mindful movement, building functional strength, and improving flexibility.",
    "Emphasis on proper alignment to ensure longevity and safety in your practice.",
    "Pranayama (breathwork) techniques to deepen the practice, calm the nervous system, and access stronger postures."
];

const Philosophy = () => {
    return (
        <section className="py-32 bg-muted-black text-off-white relative overflow-hidden">
            {/* Soft glowing background element */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-warm-glow opacity-5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

            <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10 flex flex-col md:flex-row items-center md:items-start gap-16">
                <div className="md:w-1/3">
                    <h2 className="text-sm uppercase tracking-[0.3em] text-olive font-medium mb-6">Session Focus</h2>
                    <h3 className="text-3xl md:text-5xl font-light mb-8 italic text-sand">The Philosophy</h3>
                </div>

                <div className="md:w-2/3 space-y-8">
                    {philosophyPoints.map((point, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="flex items-start gap-6 group"
                        >
                            <span className="text-olive text-xl font-light mt-1 opacity-60 group-hover:opacity-100 transition-opacity">0{index + 1}.</span>
                            <p className="text-xl md:text-2xl font-light leading-relaxed text-off-white/80 group-hover:text-off-white transition-colors">
                                {point}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Philosophy;
