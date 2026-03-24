'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FloatingNav = () => {
  const [active, setActive] = useState('Home');
  
  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Features', id: 'features' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'About Us', id: 'about' }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActive(navItems.find(item => item.id === id)?.name || 'Home');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => ({
        id: item.id,
        name: item.name,
        element: document.getElementById(item.id)
      }));

      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActive(section.name);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-8 left-0 right-0 z-50 flex justify-center"
    >
      <div className="glass-card-dark rounded-full px-6 py-3 flex items-center gap-2 shadow-2xl">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => scrollToSection(item.id)}
            className={`
              relative px-6 py-2 rounded-full font-medium smooth-transition whitespace-nowrap
              ${active === item.name 
                ? 'text-white' 
                : 'text-text-on-dark/70 hover:text-text-on-dark'
              }
            `}
          >
            {active === item.name && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 gradient-bg rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{item.name}</span>
          </button>
        ))}
      </div>
    </motion.nav>
  );
};

export default FloatingNav;

