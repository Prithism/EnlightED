'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FeatureSplit = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
              Innovate Your Classroom
            </h2>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              Transform traditional learning into an engaging, personalized experience 
              with cutting-edge AI tools designed for modern education.
            </p>
            <button className="group flex items-center gap-2 px-8 py-4 gradient-bg text-white rounded-full hover:scale-105 smooth-transition font-semibold">
              Go Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 smooth-transition" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative mt-8 md:mt-0"
          >
            <div className="rounded-large overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=800&q=80" 
                alt="Innovation"
                className="w-full h-[400px] object-cover"
              />
            </div>
            
            {/* Side card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 left-4 md:-bottom-8 md:-left-8 glass-card rounded-standard p-6 shadow-xl max-w-[240px] z-10"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 mb-3"></div>
              <h3 className="font-bold text-lg mb-1">Simplify the workflow</h3>
              <p className="text-sm text-text-secondary">Streamline your teaching process</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSplit;
