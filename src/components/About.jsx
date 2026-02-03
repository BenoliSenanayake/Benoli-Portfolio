import React from 'react';
import { motion } from 'framer-motion';
import { FaUniversity, FaCode, FaLaptopCode } from 'react-icons/fa';
import profileImg from '../assets/profile.jpg';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="about-content"
                >
                    <div className="section-header">
                        <h2 className="section-title"><span className="text-accent">01.</span> About Me</h2>
                    </div>

                    <div className="about-grid">
                        <div className="about-text">
                            <p>
                                Hello! My name is Benoli Senanayake, and I enjoy creating things that live on the internet.
                                My journey in software engineering started with a curiosity for how things work, and it has
                                evolved into a passion for building practical and innovative software solutions.
                            </p>
                            <br />
                            <p>
                                I am currently pursuing my degree at <span className="text-accent">NSBM Green University</span>.
                                I love tackling complex problems and have a strong interest in backend systems, web development,
                                and algorithm optimization.
                            </p>
                            <br />
                            <p>
                                Whether I'm designing a sleek user interface or optimizing database queries, I strive for
                                excellence and clean code in everything I do.
                            </p>

                            <ul className="about-interests">
                                <li><FaCode className="icon" /> Web Development</li>
                                <li><FaLaptopCode className="icon" /> Backend Systems</li>
                                <li><FaUniversity className="icon" /> Problem Solving</li>
                            </ul>
                        </div>

                        <div className="about-image-wrapper">
                            <div className="about-image-inner">
                                <img src={profileImg} alt="Benoli Senanayake" className="about-image" />
                                <div className="img-overlay"></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};


export default About;
