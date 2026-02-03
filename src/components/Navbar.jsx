import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
    const [nav, setNav] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const links = [
        { id: 1, link: '#home', text: 'Home' },
        { id: 2, link: '#about', text: 'About' },
        { id: 3, link: '#skills', text: 'Skills' },
        { id: 4, link: '#projects', text: 'Projects' },
        { id: 5, link: '#experience', text: 'Experience' },
        { id: 6, link: '#contact', text: 'Contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            // Simple active section detection based on scroll position
            const sections = links.map(link => document.querySelector(link.link));
            const scrollPos = window.scrollY + 100;

            sections.forEach(section => {
                if (section && section.offsetTop <= scrollPos && (section.offsetTop + section.offsetHeight) > scrollPos) {
                    setActiveSection('#' + section.id);
                }
            });
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.querySelector(id);
        if (element) {
            const headerOffset = 70;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setNav(false);
        }
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="logo" style={{ cursor: 'pointer' }}>
                    Benoli's Portfolio<span className="text-accent"></span>
                </a>

                <ul className="nav-links">
                    {links.map(({ id, link, text }) => (
                        <li key={id}>
                            <a
                                href={link}
                                onClick={(e) => scrollToSection(e, link)}
                                className={activeSection === link ? 'active' : ''}
                            >
                                {text}
                            </a>
                        </li>
                    ))}
                </ul>

                <div onClick={() => setNav(!nav)} className="mobile-toggle">
                    {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
                </div>

                {nav && (
                    <ul className="mobile-menu">
                        {links.map(({ id, link, text }) => (
                            <li key={id}>
                                <a
                                    href={link}
                                    onClick={(e) => scrollToSection(e, link)}
                                >
                                    {text}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
