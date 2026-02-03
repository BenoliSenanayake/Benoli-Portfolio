import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "Movie Seat Booking System",
            description: "A web-based application for booking movie tickets. Features include seat selection, real-time availability check, and ticket generation.",
            tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
            github: "#",
            demo: "#"
        },
        {
            title: "POS System",
            description: "Point of Sale system for a supermarket. Manages inventory, sales, generation of bills, and customer data management.",
            tech: ["Java", "JavaFX", "MySQL"],
            github: "#",
            demo: "#"
        },
        {
            title: "Deaf Communication App",
            description: "A mobile application designed to bridge the communication gap for deaf individuals using sign language recognition and text-to-speech.",
            tech: ["Flutter", "TensorFlow", "Firebase"],
            github: "#",
            demo: "#"
        },
        {
            title: "Portfolio Website",
            description: "My personal portfolio website to showcase my skills and projects. Built with React and designed with a modern dark theme.",
            tech: ["React", "Vite", "Framer Motion"],
            github: "#",
            demo: "#"
        }
    ];

    return (
        <section id="projects" className="section projects-section">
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
                                delayChildren: 0.2,
                                staggerChildren: 0.2
                            }
                        }
                    }}
                >
                    <h2 className="section-title"><span className="text-accent">03.</span> Some Things I've Built</h2>

                    <div className="projects-grid">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                className="project-card"
                                variants={{
                                    hidden: { y: 20, opacity: 0 },
                                    visible: {
                                        y: 0,
                                        opacity: 1,
                                        transition: { duration: 0.5 }
                                    }
                                }}
                                whileHover={{
                                    y: -10,
                                    transition: { type: "spring", stiffness: 300 }
                                }}
                            >
                                <div className="project-header">
                                    <FaFolder className="folder-icon" />
                                    <div className="project-links">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                                        <a href={project.demo} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /></a>
                                    </div>
                                </div>

                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <ul className="project-tech">
                                    {project.tech.map((tech, i) => (
                                        <li key={i}>{tech}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
