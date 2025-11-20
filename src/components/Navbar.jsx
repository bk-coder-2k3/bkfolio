import React, { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'top-4' : 'top-0'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`
          flex items-center justify-between h-16 px-6 rounded-full transition-all duration-300
          ${scrolled
                        ? 'bg-dark-bg/80 backdrop-blur-md border border-neon-green/30 shadow-[0_0_20px_rgba(0,255,0,0.1)]'
                        : 'bg-transparent'
                    }
        `}>
                    <div className="flex-shrink-0 flex items-center cursor-pointer group" onClick={() => window.scrollTo(0, 0)}>
                        <Shield className="h-8 w-8 text-neon-green group-hover:rotate-12 transition-transform duration-300" />
                        <span className="ml-2 text-xl font-bold text-white tracking-wider group-hover:text-neon-green transition-colors">
                            BK<span className="text-neon-green group-hover:text-white transition-colors">Folio</span>
                        </span>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-1">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="relative px-4 py-2 rounded-full text-sm font-medium text-gray-300 hover:text-white transition-colors group overflow-hidden"
                                >
                                    <span className="relative z-10">{item.name}</span>
                                    <span className="absolute inset-0 bg-neon-green/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"></span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-full text-gray-400 hover:text-white hover:bg-neon-green/20 focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6 text-neon-green" /> : <Menu className="h-6 w-6 text-neon-green" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-20 left-4 right-4 md:hidden bg-dark-surface/95 backdrop-blur-xl border border-neon-green/30 rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <div className="px-4 pt-4 pb-6 space-y-2">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-4 py-3 rounded-xl text-base font-medium text-gray-300 hover:text-white hover:bg-neon-green/10 border border-transparent hover:border-neon-green/20 transition-all"
                                >
                                    <span className="text-neon-green mr-2">&gt;</span>
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
