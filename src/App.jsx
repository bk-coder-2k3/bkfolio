import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import LoadingScreen from './components/LoadingScreen';

function App() {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <>
            <AnimatePresence>
                {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
            </AnimatePresence>

            {isLoaded && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="min-h-screen bg-dark-bg text-white font-mono selection:bg-neon-green selection:text-black"
                >
                    <Navbar />
                    <Hero />
                    <About />
                    <Skills />
                    <Projects />
                    <Contact />
                </motion.div>
            )}
        </>
    );
}

export default App;
