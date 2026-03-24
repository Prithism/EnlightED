import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Brain, Lightbulb } from 'lucide-react';

const Hero = () => {
  const icons = [
    { Icon: BookOpen, x: '10%', y: '20%' },
    { Icon: GraduationCap, x: '85%', y: '15%' },
    { Icon: Brain, x: '15%', y: '75%' },
    { Icon: Lightbulb, x: '80%', y: '70%' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[72px]">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-teal-50 to-bg-light"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-400/20 to-teal-400/20 rounded-full blur-3xl"></div>
      
      {/* Floating icons */}
      {icons.map(({ Icon, x, y }, i) => (
        <motion.div
          key={i}
          className="absolute opacity-5"
          style={{ left: x, top: y }}
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Icon className="w-16 h-16" />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-7xl md:text-8xl font-black leading-[1.1] tracking-tight mb-8"
        >
          We believe in the potential for{' '}
          <span className="gradient-text">technology</span>{' '}
          to reshape the learning experience.
        </motion.h1>
      </div>
    </section>
  );
};

export default Hero;
