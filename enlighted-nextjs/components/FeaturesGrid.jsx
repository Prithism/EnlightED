'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, BarChart3, Users, MessageCircle } from 'lucide-react';

const FeaturesGrid = () => {
  const features = [
    {
      icon: Bot,
      title: 'AI Doubt Assistant',
      description: 'Get instant answers to your questions with our intelligent AI assistant available 24/7.',
    },
    {
      icon: BarChart3,
      title: 'Smart Analytics',
      description: 'Track progress with detailed insights and personalized learning recommendations.',
    },
    {
      icon: Users,
      title: 'Peer Learning',
      description: 'Connect with classmates, share knowledge, and grow together in a collaborative environment.',
    },
    {
      icon: MessageCircle,
      title: '1:1 Mentorship',
      description: 'Access expert mentors for personalized guidance and support on your learning journey.',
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
            Features Overview
          </h2>
          <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
            Cutting-edge tools designed to enhance every aspect of the learning experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-standard p-8 smooth-transition hover:shadow-xl"
            >
              <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 dark:text-white">{feature.title}</h3>
              <p className="text-text-secondary dark:text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
