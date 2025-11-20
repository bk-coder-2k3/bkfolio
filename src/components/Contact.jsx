import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, Loader2, CheckCircle, XCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const form = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState(null); // 'success' | 'error' | null

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus(null);

        const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        console.log("Service ID:", SERVICE_ID);
        console.log("Template ID:", TEMPLATE_ID);
        console.log("Public Key:", PUBLIC_KEY);

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log("EmailJS Success:", result.text);
                setIsSubmitting(false);
                setStatus('success');
                form.current.reset();
                setTimeout(() => setStatus(null), 5000);
            }, (error) => {
                console.error("EmailJS Error:", error);
                setIsSubmitting(false);
                setStatus('error');
            });
    };

    return (
        <section id="contact" className="py-20 bg-dark-bg relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        <span className="text-neon-green">/</span> Initialize Handshake
                    </h2>
                    <div className="h-1 w-20 bg-neon-green mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
                        <p className="text-gray-400 mb-8">
                            Whether you have a question, a project proposal, or just want to say hi,
                            my inbox is always open. I'll try my best to get back to you!
                        </p>

                        <div className="space-y-6">
                            <a href="mailto:arunbharath2016@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-neon-green transition-colors group">
                                <div className="p-3 bg-dark-surface rounded-lg border border-gray-800 group-hover:border-neon-green/50">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <span>arunbharath2016@gmail.com</span>
                            </a>

                            <a href="https://github.com/bk-coder-2k3" className="flex items-center gap-4 text-gray-300 hover:text-neon-green transition-colors group">
                                <div className="p-3 bg-dark-surface rounded-lg border border-gray-800 group-hover:border-neon-green/50">
                                    <Github className="w-6 h-6" />
                                </div>
                                <span>github.com/bk-coder-2k3</span>
                            </a>

                            <a href="https://www.linkedin.com/in/bkcrazy/" className="flex items-center gap-4 text-gray-300 hover:text-neon-green transition-colors group">
                                <div className="p-3 bg-dark-surface rounded-lg border border-gray-800 group-hover:border-neon-green/50">
                                    <Linkedin className="w-6 h-6" />
                                </div>
                                <span>linkedin.com/in/bkcrazy</span>
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-dark-surface p-8 rounded-xl border border-gray-800"
                    >
                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <div>
                                <label htmlFor="user_name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors"
                                    placeholder="Name"
                                />
                            </div>

                            <div>
                                <label htmlFor="user_email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors"
                                    placeholder="name@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    required
                                    className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-neon-green text-black font-bold py-3 rounded-lg hover:bg-neon-green/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Sending...
                                    </>
                                ) : status === 'success' ? (
                                    <>
                                        <CheckCircle className="w-5 h-5" />
                                        Message Sent!
                                    </>
                                ) : status === 'error' ? (
                                    <>
                                        <XCircle className="w-5 h-5" />
                                        Failed to Send
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Send Message
                                    </>
                                )}
                            </button>

                            {status === 'error' && (
                                <p className="text-red-500 text-sm text-center mt-2">
                                    Something went wrong. Please check your connection or try again later.
                                </p>
                            )}
                        </form>
                    </motion.div>
                </div>

                <div className="mt-20 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} BK Portfolio. All rights reserved.</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
