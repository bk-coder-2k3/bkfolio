import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Globe, Database, Lock, Server, Cpu } from 'lucide-react';

const Skills = () => {
    const skills = [
        {
            category: "Offensive Security",
            icon: <Shield className="w-8 h-8 text-neon-green" />,
            items: ["Penetration Testing", "Vulnerability Assessment", "Social Engineering", "Exploit Development"]
        },
        {
            category: "Network Defense",
            icon: <Lock className="w-8 h-8 text-neon-blue" />,
            items: ["Firewall Configuration", "IDS/IPS", "Traffic Analysis", "Incident Response"]
        },
        {
            category: "Web Security",
            icon: <Globe className="w-8 h-8 text-neon-pink" />,
            items: ["OWASP Top 10", "Secure Coding", "API Security", "WAF Implementation"]
        },
        {
            category: "Tools & OS",
            icon: <Terminal className="w-8 h-8 text-yellow-400" />,
            items: ["Kali Linux", "Metasploit", "Burp Suite", "Wireshark", "Nmap"]
        },
        {
            category: "Programming",
            icon: <Code className="w-8 h-8 text-purple-400" />,
            items: ["Python", "Bash Scripting", "JavaScript", "C/C++"]
        }
    ];

    function Terminal(props) {
        return (
            <svg
                {...props}
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" x2="20" y1="19" y2="19" />
            </svg>
        )
    }

    function Code(props) {
        return (
            <svg
                {...props}
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        )
    }

    return (
        <section id="skills" className="py-20 bg-dark-bg relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        <span className="text-neon-green">/</span> Technical Arsenal
                    </h2>
                    <div className="h-1 w-20 bg-neon-green mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Tools and technologies I utilize to secure digital frontiers.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.03, borderColor: 'rgba(0, 255, 0, 0.5)' }}
                            className="bg-dark-surface border border-gray-800 p-6 rounded-xl hover:shadow-[0_0_20px_rgba(0,255,0,0.1)] transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-gray-900 rounded-lg group-hover:bg-neon-green/10 transition-colors">
                                    {skill.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white group-hover:text-neon-green transition-colors">
                                    {skill.category}
                                </h3>
                            </div>
                            <div className="space-y-2">
                                {skill.items.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-neon-green rounded-full"></div>
                                        <span className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
