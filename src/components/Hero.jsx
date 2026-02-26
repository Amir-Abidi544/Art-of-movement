import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Classes", href: "#classes" },
        { name: "Sessions", href: "#sessions" },
        { name: "Workshops", href: "#workshops" },
    ];

    const scrollToTop = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-muted-black">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 w-full h-full z-0">
                <img
                    src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070&auto=format&fit=crop"
                    alt="Yoga Flow Mindful Movement"
                    className="w-full h-full object-cover object-center opacity-80"
                />
                {/* Warm Cinematic Gradient Map Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-muted-black/30 to-black/40"></div>
                <div className="absolute inset-0 bg-warm-glow mix-blend-overlay opacity-30"></div>
            </div>

            {/* Floating Header / Nav Pill - Sticky (Fixed) */}
            <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full px-4 md:px-6 py-3 flex items-center shadow-2xl w-[90%] md:w-auto justify-between md:justify-start transition-all duration-500 ${scrolled ? 'bg-muted-black/95 border border-white/10' : 'glass-panel'}`}>
                {/* Mobile Logo (Visible only on mobile inside nav pill) */}
                <button
                    onClick={scrollToTop}
                    className="md:hidden flex items-center space-x-2 focus:outline-none"
                >
                    <img src="/meditation-icon.svg" className="w-6 h-6 invert" alt="Logo" />
                    <span className="text-white font-medium text-sm tracking-tight">Art of Movement.</span>
                </button>

                <div className="hidden md:flex items-center space-x-6 text-sm text-white/90">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="hover:text-white transition-colors">
                            {link.name}
                        </a>
                    ))}
                    <span className="text-white/30">|</span>
                </div>
                <a href="#classes" className="hidden md:block md:ml-6 text-sm font-medium text-white hover:text-white/80 transition-colors cursor-pointer">
                    Meditation
                </a>

                {/* Hamburger Toggle (Phone version) */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-50 group focus:outline-none"
                    aria-label="Toggle Menu"
                >
                    <motion.span
                        animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                        className="w-6 h-0.5 bg-white block transition-all"
                    ></motion.span>
                    <motion.span
                        animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                        className="w-6 h-0.5 bg-white block"
                    ></motion.span>
                    <motion.span
                        animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                        className="w-6 h-0.5 bg-white block transition-all"
                    ></motion.span>
                </button>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-30 flex items-center justify-center bg-black/95 backdrop-blur-xl md:hidden"
                    >
                        <div className="flex flex-col items-center space-y-8">
                            {navLinks.map((link) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-white text-3xl font-light tracking-[0.2em] uppercase hover:text-olive transition-colors"
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                            <motion.a
                                href="#classes"
                                onClick={() => setIsMenuOpen(false)}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="px-8 py-3 bg-white text-black rounded-full font-medium tracking-widest text-sm uppercase"
                            >
                                Meditation
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Top Left Brand Name (Desktop Only) */}
            <button
                onClick={scrollToTop}
                className="absolute top-8 left-8 z-20 hidden md:flex items-center space-x-3 focus:outline-none group"
            >
                <img src="/meditation-icon.svg" className="w-8 h-8 invert opacity-90 transition-transform group-hover:scale-110" alt="Logo" />
                <span className="text-white font-semibold text-xl tracking-wide">Art of Movement.</span>
            </button>

            {/* Floating Badges */}
            <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
                {/* Mindfulness Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="absolute top-[30%] left-[20%] md:left-[35%] glass-panel rounded-full px-4 py-1.5 flex items-center space-x-2 animate-float"
                >
                    <span className="text-xs text-white/90 tracking-wider">↗ Mindfulness</span>
                </motion.div>

                {/* Balance Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="absolute top-[50%] left-[10%] md:left-[25%] glass-panel rounded-full px-4 py-1.5 flex items-center space-x-2 animate-float-delayed"
                >
                    <span className="text-xs text-white/90 tracking-wider">↗ Balance</span>
                </motion.div>

                {/* Flexibility Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.9 }}
                    className="absolute top-[40%] right-[15%] md:right-[30%] glass-panel rounded-full px-4 py-1.5 flex items-center space-x-2 animate-float"
                >
                    <span className="text-xs text-white/90 tracking-wider">↗ Flexibility</span>
                </motion.div>
            </div>

            {/* Main Hero Content */}
            <div className="relative z-20 text-center flex flex-col items-center px-4 max-w-4xl mx-auto mt-24">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="text-white text-5xl md:text-7xl font-medium tracking-tight leading-tight mb-6 drop-shadow-lg"
                >
                    Achieve your goals with<br />
                    <span className="italic font-light">mindful movement</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                    className="text-white/80 text-lg md:text-xl font-light tracking-wide mb-10 max-w-xl"
                >
                    Discover a healthier, stronger, and more mindful you – one step at a time, based right here in Malta.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <a
                        href="https://wa.me/35677418079"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex glass-panel !bg-muted-black/80 !border-white/10 hover:!bg-white hover:text-muted-black text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium transition-all duration-500 ease-out"
                    >
                        Book a Session
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
