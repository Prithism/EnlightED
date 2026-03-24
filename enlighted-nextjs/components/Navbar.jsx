'use client';

import React from 'react';
import { Sparkles, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <button 
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 hover:opacity-80 smooth-transition"
        >
          <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <span className="text-xl font-bold tracking-tight dark:text-white">Enlighted</span>
        </button>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 smooth-transition"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-text-secondary dark:text-gray-300" />
            ) : (
              <Sun className="w-5 h-5 text-text-secondary dark:text-gray-300" />
            )}
          </button>
          <button className="text-text-secondary dark:text-gray-300 hover:text-text-primary dark:hover:text-white smooth-transition font-medium">
            Log in
          </button>
          <button className="px-6 py-2.5 bg-text-primary dark:bg-blue-600 text-white rounded-full hover:scale-105 smooth-transition font-medium">
            Sign up
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
