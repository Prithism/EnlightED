'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, User, Globe } from 'lucide-react';

const Values = () => {
  const values = [
    {
      icon: Target,
      title: 'Mastery',
      description: 'We believe in deep understanding over surface-level knowledge. Every student deserves to truly master their subjects.',
    },
    {
      icon: User,
      title: 'Personalization',
      description: 'Learning is personal. Our AI adapts to each student\'s unique pace, style, and needs.',
    },
    {
      icon: Globe,
      title: 'Accessibility',
      description: 'Quality education should be available to everyone, everywhere. We\'re breaking down barriers to learning.',
    },
  ];

  return (
    <section className="py-32 px-6 bg-dark-section relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-text-on-dark mb-4 tracking-tight">
            Our Core Values
          </h2>
          <p className="text-lg text-text-on-dark/70">
            The principles that guide everything we do
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -8 }}
              className="glass-card-dark rounded-standard p-10 smooth-transition"
            >
              <div className="w-16 h-16 rounded-xl gradient-bg flex items-center justify-center mb-6">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-on-dark mb-4">{value.title}</h3>
              <p className="text-text-on-dark/70 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;

