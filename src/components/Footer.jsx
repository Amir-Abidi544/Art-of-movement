import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-muted-black text-off-white/80 py-12 px-6 lg:px-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h4 className="text-xl font-medium text-white mb-2">Art of Movement</h4>
                    <p className="text-sm font-light uppercase tracking-widest text-olive">Yoga Flow</p>
                </div>

                <div className="flex flex-col items-center md:items-end text-sm font-light space-y-2">
                    <a href="https://instagram.com/artofmovementmalta" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        Instagram: @artofmovementmalta
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        Facebook: @artofmovement
                    </a>
                    <a href="https://wa.me/35677418079" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        WhatsApp: +356 7741 8079
                    </a>
                    <p className="text-off-white/50 pt-4 md:pt-0">Based in Malta</p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-xs text-off-white/40 font-light">
                &copy; {new Date().getFullYear()} Art of Movement – Yoga Flow. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
