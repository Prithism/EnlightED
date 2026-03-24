'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AboutText = () => {
  return (
    <section className="py-24 px-6 bg-bg-soft dark:bg-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-black mb-8 tracking-tight dark:text-white">
            About Us
          </h2>
          <div className="space-y-6 text-base md:text-lg text-text-secondary dark:text-gray-400 leading-relaxed">
            <p>
              Founded in 2020, Enlighted emerged from a simple observation: traditional 
              education wasn't keeping pace with how students actually learn. We saw an 
              opportunity to bridge this gap using artificial intelligence and modern 
              technology.
            </p>
            <p>
              Today, we serve over 800 schools worldwide, helping 15,000+ students achieve 
              their full potential. Our platform combines cutting-edge AI with proven 
              pedagogical methods to create personalized learning experiences that adapt 
              to each student's unique needs.
            </p>
            <p>
              We're not just building software—we're building the future of education. 
              A future where every student has access to world-class learning resources, 
              personalized guidance, and the tools they need to succeed.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutText;

