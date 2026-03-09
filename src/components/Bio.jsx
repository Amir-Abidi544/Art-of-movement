import React from 'react';
import { motion } from 'framer-motion';

const Bio = () => {
    return (
        <section id="bio" className="py-28 md:py-36 bg-soft-sage relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-olive/5 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-6 lg:px-16 relative z-10 flex flex-col md:flex-row gap-16 md:gap-24 items-center">
                {/* Left side: Heading */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/3 text-center md:text-left"
                >
                    <div className="w-10 h-1 bg-olive rounded-full mb-8 mx-auto md:mx-0"></div>
                    <h2 className="text-[11px] uppercase tracking-[0.4em] text-olive font-semibold mb-5">Background</h2>
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-muted-black leading-tight italic">
                        My Journey
                    </h3>
                </motion.div>

                {/* Right side: Text */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="md:w-2/3 space-y-8"
                >
                    <p className="text-lg md:text-xl font-light leading-relaxed text-muted-black/80">
                        With a background in ballet and contemporary dance, I have always been deeply passionate about conscious body movement. My journey into yoga began in 2015, expanding my understanding of movement beyond performance into presence and awareness.
                    </p>
                    <p className="text-lg md:text-xl font-light leading-relaxed text-muted-black/80">
                        I am a certified 200-hour teacher with Yoga Alliance, and I have been practicing and teaching yoga with dedication and the sincere desire to transmit its transformative power.
                    </p>
                    <div className="pl-6 border-l-2 border-olive/30 mt-8 py-2">
                        <p className="text-lg md:text-xl font-serif italic leading-relaxed text-muted-black/90">
                            "My approach blends the grace and fluidity of dance with the depth and mindfulness of yoga. Breath is at the heart of my teaching — I integrate pranayama techniques to help students evolve safely, access deeper postures, and truly feel their inner progress throughout the practice."
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Bio;
