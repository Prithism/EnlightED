'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Team = () => {
  const team = [
    {
      name: 'Dr. Alexandra Martinez',
      role: 'Chief Education Officer',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
      description: 'With over 15 years in educational technology, Dr. Martinez leads our mission to revolutionize learning. She holds a PhD in Cognitive Science from MIT and has published extensively on adaptive learning systems. Her vision combines cutting-edge AI with proven pedagogical methods to create truly personalized education experiences.',
    },
    {
      name: 'James Chen',
      role: 'Head of AI Research',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
      description: 'James brings deep expertise in machine learning and natural language processing. Previously at Google Brain, he specialized in developing AI systems that understand and adapt to human learning patterns. His work on our AI Doubt Assistant has helped thousands of students get instant, accurate answers to their questions.',
    },
  ];

  return (
    <section className="py-24 px-6 bg-bg-soft dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight dark:text-white">
            Meet Our Team
          </h2>
          <p className="text-lg text-text-secondary dark:text-gray-400">
            Passionate experts dedicated to transforming education
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card rounded-standard overflow-hidden"
            >
              <div className="h-80 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover hover:scale-105 smooth-transition"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-1 dark:text-white">{member.name}</h3>
                <p className="text-text-secondary dark:text-gray-400 font-medium mb-4">{member.role}</p>
                <p className="text-text-secondary dark:text-gray-400 leading-relaxed">{member.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

