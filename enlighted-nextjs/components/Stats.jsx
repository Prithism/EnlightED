'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Stats = () => {
  const stats = [
    { value: '5+', label: 'Education Industry' },
    { value: '800', label: 'Schools Worldwide' },
    { value: '15K', label: 'Students' },
    { value: '40+', label: 'AI Models' },
  ];

  return (
    <section className="py-24 px-6 bg-bg-light dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-black gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-text-secondary dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
