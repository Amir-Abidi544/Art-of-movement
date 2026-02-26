import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, Users } from 'lucide-react';

const sessions = [
    {
        icon: <MapPin className="w-8 h-8 text-olive mb-6" strokeWidth={1.5} />,
        title: "Studio Classes",
        description: "Multi-level yoga classes taught in various serene locations across Malta."
    },
    {
        icon: <User className="w-8 h-8 text-olive mb-6" strokeWidth={1.5} />,
        title: "Private Sessions",
        description: "One-on-one tailored yoga sessions designed to meet your specific goals and needs."
    },
    {
        icon: <Users className="w-8 h-8 text-olive mb-6" strokeWidth={1.5} />,
        title: "Small Groups",
        description: "Intimate at-home yoga classes for you and your friends, moving together."
    }
];

const Sessions = () => {
    return (
        <section id="sessions" className="py-24 bg-off-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center mb-16">
                    <h2 className="text-sm uppercase tracking-[0.3em] text-olive font-medium mb-4">Types of Sessions</h2>
                    <h3 className="text-3xl md:text-5xl font-light text-muted-black">How We Move</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                    {sessions.map((session, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="flex flex-col items-center md:items-start p-8 rounded-2xl bg-white/50 backdrop-blur-sm shadow-sm"
                        >
                            {session.icon}
                            <h4 className="text-2xl font-light mb-4">{session.title}</h4>
                            <p className="text-muted-black/70 font-light leading-relaxed">
                                {session.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Sessions;
