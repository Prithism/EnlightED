import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FloatingNav = () => {
  const [active, setActive] = useState('Home');
  
  const navItems = ['Home', 'Features', 'Testimonials', 'About Us'];

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="glass-card-dark rounded-full px-6 py-3 flex items-center gap-2 shadow-2xl">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={`
              relative px-6 py-2 rounded-full font-medium smooth-transition
              ${active === item 
                ? 'text-white' 
                : 'text-text-on-dark/70 hover:text-text-on-dark'
              }
            `}
          >
            {active === item && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 gradient-bg rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{item}</span>
          </button>
        ))}
      </div>
    </motion.nav>
  );
};

export default FloatingNav;
