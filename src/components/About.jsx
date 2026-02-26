import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 md:py-32 px-6 lg:px-12 max-w-5xl mx-auto bg-off-white text-center flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
            >
                <h2 className="text-sm uppercase tracking-[0.3em] text-olive font-medium mb-8">Philosophy</h2>
                <p className="text-2xl md:text-4xl font-light leading-relaxed md:leading-snug text-muted-black break-words">
                    "My approach is rooted in <span className="italic text-olive">mindful movement</span>, breath, and alignment.
                    I create a supportive and encouraging environment with personalized attention,
                    helping students progress confidently and enhance wellbeing on and off the mat."
                </p>
            </motion.div>
            <div className="w-12 h-px bg-muted-black/20 mt-16"></div>
        </section>
    );
};

export default About;
