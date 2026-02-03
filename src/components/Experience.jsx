import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaUsers } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
    return (
        <section id="experience" className="section experience-section">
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
                                delayChildren: 0.3,
                                staggerChildren: 0.2
                            }
                        }
                    }}
                >
                    <h2 className="section-title"><span className="text-accent">04.</span> Education & Experience</h2>

                    <div className="experience-container">
                        <motion.div
                            className="timeline-item"
                            variants={{
                                hidden: { x: -20, opacity: 0 },
                                visible: { x: 0, opacity: 1, transition: { duration: 0.5 } }
                            }}
                        >
                            <div className="timeline-icon">
                                <FaGraduationCap />
                            </div>
                            <div className="timeline-content">
                                <span className="date">2023 - Present</span>
                                <h3>BSc (Hons) in Software Engineering</h3>
                                <h4>NSBM Green University</h4>
                                <p>Currently pursuing my degree, focusing on core software engineering principles, algorithms, and system design.</p>
                            </div>
                        </motion.div>

                        <motion.div
                            className="timeline-item"
                            variants={{
                                hidden: { x: 20, opacity: 0 },
                                visible: { x: 0, opacity: 1, transition: { duration: 0.5 } }
                            }}
                        >
                            <div className="timeline-icon">
                                <FaAward />
                            </div>
                            <div className="timeline-content">
                                <span className="date">2024</span>
                                <h3>Hackathons & Contests</h3>
                                <h4>Various Events</h4>
                                <p>Actively participated in university hackathons and coding competitions, enhancing problem-solving skills under pressure.</p>
                            </div>
                        </motion.div>

                        <motion.div
                            className="timeline-item"
                            variants={{
                                hidden: { x: -20, opacity: 0 },
                                visible: { x: 0, opacity: 1, transition: { duration: 0.5 } }
                            }}
                        >
                            <div className="timeline-icon">
                                <FaUsers />
                            </div>
                            <div className="timeline-content">
                                <span className="date">2023 - Present</span>
                                <h3>University Societies</h3>
                                <h4>IEEE, WIE, Student Circles</h4>
                                <p>Member of IEEE Student Branch and Women in Engineering (WIE). Engaged in organizing tech events and workshops.</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
