import React from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaBootstrap, FaCode, FaDatabase } from 'react-icons/fa';
// import { SiCplusplus, SiMysql, SiVisualstudiocode } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
    const skills = {
        languages: [
            { name: 'Java', icon: <FaJava /> },
            { name: 'Python', icon: <FaPython /> },
            { name: 'C / C++', icon: <FaCode /> }, // Replaced SiCplusplus
            { name: 'JavaScript', icon: <FaJs /> },
        ],
        web: [
            { name: 'HTML5', icon: <FaHtml5 /> },
            { name: 'CSS3', icon: <FaCss3Alt /> },
            { name: 'Bootstrap', icon: <FaBootstrap /> },
            { name: 'JSP & Servlets', icon: <FaCode /> },
        ],
        tools: [
            { name: 'MySQL', icon: <FaDatabase /> }, // Replaced SiMysql
            { name: 'Git', icon: <FaGitAlt /> },
            { name: 'GitHub', icon: <FaGithub /> },
            { name: 'VS Code', icon: <FaCode /> }, // Replaced SiVisualstudiocode
        ]
    };

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                delayChildren: 0.1,
                                staggerChildren: 0.1
                            }
                        }
                    }}
                >
                    <h2 className="section-title"><span className="text-accent">02.</span> Technical Skills</h2>

                    <div className="skills-grid">
                        <div className="skill-category">
                            <h3>Programming Languages</h3>
                            <div className="skill-list">
                                {skills.languages.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        className="skill-item"
                                        variants={{
                                            hidden: { y: 20, opacity: 0 },
                                            visible: { y: 0, opacity: 1 }
                                        }}
                                        whileHover={{ scale: 1.1, color: "var(--accent-primary)" }}
                                    >
                                        <span className="skill-icon">{skill.icon}</span>
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="skill-category">
                            <h3>Web Technologies</h3>
                            <div className="skill-list">
                                {skills.web.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        className="skill-item"
                                        variants={{
                                            hidden: { y: 20, opacity: 0 },
                                            visible: { y: 0, opacity: 1 }
                                        }}
                                        whileHover={{ scale: 1.1, color: "var(--accent-primary)" }}
                                    >
                                        <span className="skill-icon">{skill.icon}</span>
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="skill-category">
                            <h3>Tools & Databases</h3>
                            <div className="skill-list">
                                {skills.tools.map((skill, index) => (
                                    <motion.div
                                        key={index}
                                        className="skill-item"
                                        variants={{
                                            hidden: { y: 20, opacity: 0 },
                                            visible: { y: 0, opacity: 1 }
                                        }}
                                        whileHover={{ scale: 1.1, color: "var(--accent-primary)" }}
                                    >
                                        <span className="skill-icon">{skill.icon}</span>
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
