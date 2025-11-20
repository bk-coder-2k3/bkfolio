import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldCheck, Lock } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
            {/* Background Grid Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f01_1px,transparent_1px),linear-gradient(to_bottom,#0f01_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="mb-12 relative inline-block group">
                        <div className="absolute inset-0 bg-neon-green blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)' }}></div>
                        <div className="relative w-48 h-48 md:w-56 md:h-56 p-1 bg-neon-green/30" style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)' }}>
                            <div className="absolute inset-0 bg-neon-green/10 z-10" style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)' }}></div>
                            <img
                                src="/Profile.jpg"
                                alt="Bharat"
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)' }}
                            />
                            {/* Scanning Line Effect */}
                            <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-neon-green/20 to-transparent z-20 animate-scan pointer-events-none"></div>
                        </div>

                        {/* Decorative Corner Accents */}
                        <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-neon-green opacity-60"></div>
                        <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-neon-green opacity-60"></div>
                    </div>

                    <div className="inline-flex items-center justify-center p-2 bg-neon-green/10 rounded-full mb-6 border border-neon-green/30">
                        <Terminal className="w-4 h-4 text-neon-green mr-2" />
                        <span className="text-neon-green text-sm font-mono">System Online</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                        <span className="block mb-2 text-gray-400 text-2xl md:text-3xl font-mono">Hello, I'm </span>
                        <span className="relative inline-block">
                            <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue animate-glitch">
                                Bharath Kumar
                            </span>
                        </span>
                    </h1>

                    <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto font-mono">
                        <span className="text-neon-green">&gt;</span> Cybersecurity Specialist | Penetration Tester | Network Defender
                    </p>

                    <div className="mt-10 flex justify-center gap-4">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 bg-neon-green text-black font-bold rounded-sm hover:bg-neon-green/90 transition-colors flex items-center"
                        >
                            <ShieldCheck className="w-5 h-5 mr-2" />
                            View Operations
                        </motion.a>
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 border border-neon-green text-neon-green font-bold rounded-sm hover:bg-neon-green/10 transition-colors flex items-center"
                        >
                            <Lock className="w-5 h-5 mr-2" />
                            Secure Comms
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section >
    );
};

export default Hero;
