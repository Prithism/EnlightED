'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Benefits = () => {
  const benefits = [
    'Personalized Learning',
    'AI-Driven',
    'Real-time Analytics',
    'Interactive Lessons',
    'Automated Grading',
    'Parent Portal',
    'Mobile Ready',
    'Cloud Sync',
    'Expert Support',
    'Gamified Progress',
    'Secure Data',
    'Collaborative Tools',
  ];

  return (
    <section className="py-32 px-6 bg-dark-section relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-text-on-dark mb-4 tracking-tight">
            Benefits that <span className="gradient-text">elevate</span> your experience
          </h2>
          <p className="text-lg text-text-on-dark/70 max-w-2xl mx-auto">
            Everything you need to transform education, all in one platform
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(37, 99, 235, 0.4)' }}
              className="glass-card-dark rounded-full px-6 py-4 text-center smooth-transition cursor-pointer"
            >
              <span className="text-text-on-dark font-semibold">{benefit}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

