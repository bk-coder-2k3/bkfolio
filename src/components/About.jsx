import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Terminal } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 bg-dark-surface relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        <span className="text-neon-green">/</span> About Me
                    </h2>
                    <div className="h-1 w-20 bg-neon-green mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-neon-green/20 rounded-lg blur-lg"></div>
                        <div className="relative bg-black border border-neon-green/30 rounded-lg p-6 font-mono text-sm md:text-base shadow-2xl">
                            <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="ml-2 text-gray-500 text-xs">user@bkfolio:~/profile</span>
                            </div>
                            <div className="space-y-4 text-gray-300">
                                <p>
                                    <span className="text-neon-green">$</span> cat bio.txt
                                </p>
                                <p>
                                    I am a passionate Cybersecurity Specialist dedicated to securing digital infrastructures.
                                    With a background in ethical hacking and network defense, I help organizations identify vulnerabilities
                                    before malicious actors can exploit them.
                                </p>
                                <p>
                                    <span className="text-neon-green">$</span> ls -la traits/
                                </p>
                                <ul className="list-disc list-inside pl-4 space-y-1 text-neon-blue">
                                    <li>Problem_Solver</li>
                                    <li>Continuous_Learner</li>
                                    <li>Detail_Oriented</li>
                                    <li>Ethical_Mindset</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="space-y-6"
                    >
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-neon-green/10 rounded-lg border border-neon-green/20">
                                <User className="w-6 h-6 text-neon-green" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Who I Am</h3>
                                <p className="text-gray-400">
                                    A security enthusiast who loves breaking things to make them stronger. I specialize in web application security and network penetration testing.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-neon-green/10 rounded-lg border border-neon-green/20">
                                <Code className="w-6 h-6 text-neon-green" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">My Mission</h3>
                                <p className="text-gray-400">
                                    To create a safer digital environment by implementing robust security measures and promoting security awareness.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-neon-green/10 rounded-lg border border-neon-green/20">
                                <Terminal className="w-6 h-6 text-neon-green" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Approach</h3>
                                <p className="text-gray-400">
                                    I combine automated tools with manual testing techniques to uncover deep-seated vulnerabilities that automated scanners often miss.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
