import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
    const [text, setText] = useState('');
    const fullText = "> Initializing...\n> Loading Modules...\n> Verifying Encryption...\n> Establishing Secure Connection...\n> Access Granted.";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setText(fullText.substring(0, index));
            index++;

            if (index > fullText.length) {
                clearInterval(interval);
                setTimeout(() => {
                    onComplete();
                }, 1000);
            }
        }, 40);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center text-neon-green font-mono p-4"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
        >
            <div className="w-full max-w-md">
                <pre className="whitespace-pre-wrap text-sm md:text-base">
                    {text}
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-2 h-4 bg-neon-green ml-1 align-middle"
                    />
                </pre>

                <div className="mt-8 h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-neon-green"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4.5, ease: "linear" }}
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
