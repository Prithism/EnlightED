import React from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-blue-600" />
          <span className="text-xl font-bold tracking-tight">enlighted</span>
        </div>
        
        <div className="flex items-center gap-6">
          <button className="text-text-secondary hover:text-text-primary smooth-transition font-medium">
            Log in
          </button>
          <button className="px-6 py-2.5 bg-text-primary text-white rounded-full hover:scale-105 smooth-transition font-medium">
            Sign up
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
