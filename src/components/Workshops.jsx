import React from 'react';
import { motion } from 'framer-motion';
import workshop1 from '../assets/workshops/1.jpg';
import workshop2 from '../assets/workshops/2.jpg';
import workshop3 from '../assets/workshops/3.jpg';

const workshops = [
    {
        title: "Inversion Workshop",
        date: "Coming Soon",
        image: workshop1,
        description: "Conquer your fears and build the foundations for safe, controlled inversions. Open to intermediate practitioners."
    },
    {
        title: "Core & Strength",
        date: "Monthly Focus",
        image: workshop2,
        description: "A deep dive into building the functional core strength necessary to support advanced asana and daily movement."
    },
    {
        title: "Backbends Focus",
        date: "Coming Soon",
        image: workshop3,
        description: "Open the heart and safely explore spinal extension. Learn the biomechanics of deep, supported backbending."
    }
];

const Workshops = () => {
    return (
        <section id="workshops" className="py-24 bg-soft-beige">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-sm uppercase tracking-[0.3em] text-olive font-medium mb-4">Deep Dives</h2>
                        <h3 className="text-3xl md:text-5xl font-light text-muted-black">Themed Workshops</h3>
                    </div>
                    <a
                        href="https://wa.me/35677418079"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm uppercase tracking-widest font-medium border-b border-muted-black pb-1 hover:text-olive hover:border-olive transition-colors"
                    >
                        Inquire about schedule
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {workshops.map((workshop, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="bg-sand/30 overflow-hidden rounded-2xl border border-sand hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group flex flex-col"
                        >
                            <div className="aspect-[16/9] overflow-hidden">
                                <img
                                    src={workshop.image}
                                    alt={workshop.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-10 flex flex-col flex-grow">
                                <div className="text-xs uppercase tracking-widest text-olive font-medium mb-4">{workshop.date}</div>
                                <h4 className="text-2xl font-light mb-6 text-muted-black">{workshop.title}</h4>
                                <p className="text-muted-black/70 font-light leading-relaxed mb-8 flex-grow">
                                    {workshop.description}
                                </p>
                                <div className="w-full h-px bg-muted-black/10 mt-auto group-hover:bg-olive/40 transition-colors"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Final CTA Strip */}
            <div className="max-w-4xl mx-auto text-center mt-32 px-6">
                <h2 className="text-4xl md:text-5xl font-light text-muted-black mb-10 italic">Ready to move, breathe, and grow?</h2>
                <a
                    href="https://wa.me/35677418079"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-muted-black text-off-white px-10 py-5 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-olive transition-colors duration-300"
                >
                    Contact me on WhatsApp
                </a>
            </div>
        </section>
    );
};

export default Workshops;
