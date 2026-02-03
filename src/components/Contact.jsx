import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaFacebook } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container contact-container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="contact-content text-center"
                >
                    <p className="contact-subtitle text-accent">05. What’s Next?</p>
                    <h2 className="contact-title">Get In Touch</h2>
                    <p className="contact-text">
                        I am currently looking for new opportunities and my inbox is always open.
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <a href="mailto:benoli2002senanayake@gmail.com" className="btn btn-primary contact-btn">
                        Say Hello
                    </a>

                    <div className="social-links">
                        <a href="https://github.com/BenoliSenanayake" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/benoli-senanayake-2945b1325" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                        <a href="mailto:benoli2002senanayake@gmail.com" aria-label="Email"><FaEnvelope /></a>
                        <a href="https://www.facebook.com/share/1FXU7VDtE3/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
