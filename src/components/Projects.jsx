import React from 'react';
import { motion } from 'framer-motion';
import { Github, Lock, Unlock } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "Network Vulnerability Scanner",
            description: "A Python-based automated scanner that identifies common network vulnerabilities and generates detailed reports.",
            tech: ["Python", "Nmap", "Scapy"],
            github: "https://github.com/bk-coder-2k3/network-scanner",
            live: "#",
            status: "Classified"
        },
        {
            title: "Secure Chat Application",
            description: "End-to-end encrypted messaging platform built with React and Socket.io, featuring self-destructing messages.",
            tech: ["React", "Node.js", "Socket.io", "AES-256"],
            github: "https://github.com/bk-coder-2k3/secure-chatbox",
            live: "#",
            status: "Public"
        },
        {
            title: "Malware Analysis Sandbox",
            description: "Isolated environment for safely executing and analyzing suspicious files to determine their behavior.",
            tech: ["VirtualBox", "Cuckoo", "Python"],
            github: "https://github.com/bk-coder-2k3/malware-scanner",
            live: "#",
            status: "Restricted"
        },
        {
            title: "SQL Injection Analysis",
            description: "Automated vulnerability assessment and penetration testing of DVWA using SQLMap to demonstrate SQL injection exploits.",
            tech: ["SQLMap", "Python", "DVWA", "Burp Suite"],
            github: "https://github.com/bk-coder-2k3/SQLMAP-DVWA",
            live: "#",
            status: "Public"
        }
    ];

    return (
        <section id="projects" className="py-20 bg-dark-surface relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        <span className="text-neon-green">/</span> Operations Log
                    </h2>
                    <div className="h-1 w-20 bg-neon-green mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ProjectCard = ({ project, index }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative group h-full"
        >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-green to-neon-blue rounded-xl opacity-50 group-hover:opacity-100 blur transition duration-500"></div>
            <div className="relative h-full bg-black rounded-xl p-6 flex flex-col justify-between border border-gray-800">
                <div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-gray-900 rounded-lg">
                            {isHovered ? (
                                <Unlock className="w-6 h-6 text-neon-green" />
                            ) : (
                                <Lock className="w-6 h-6 text-gray-500" />
                            )}
                        </div>
                        <span className={`text-xs font-mono px-2 py-1 rounded border ${project.status === 'Classified' ? 'border-red-500 text-red-500' :
                            project.status === 'Restricted' ? 'border-yellow-500 text-yellow-500' :
                                'border-neon-green text-neon-green'
                            }`}>
                            {project.status.toUpperCase()}
                        </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-green transition-colors">
                        {project.title}
                    </h3>

                    <p className="text-gray-400 mb-4 text-sm">
                        {project.description}
                    </p>
                </div>

                <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((t, i) => (
                            <span key={i} className="text-xs font-mono text-neon-blue bg-neon-blue/10 px-2 py-1 rounded">
                                {t}
                            </span>
                        ))}
                    </div>

                    <div className="flex gap-4">
                        <a href={project.github} className="flex items-center text-gray-400 hover:text-white transition-colors text-sm">
                            <Github className="w-4 h-4 mr-2" />
                            Code
                        </a>

                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Projects;
