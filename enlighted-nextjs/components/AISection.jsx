'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mic, ScanLine, Sparkles } from 'lucide-react';

const AISection = () => {
  return (
    <section className="py-24 px-6 mb-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
              AI Doubt Resolution
            </h2>
            <p className="text-lg text-text-secondary mb-10 leading-relaxed">
              Get instant help through multiple input methods. Our AI understands your questions 
              no matter how you ask them.
            </p>
            
            <div className="space-y-6">
              <motion.div
                whileHover={{ x: 8 }}
                className="flex items-start gap-4 p-6 glass-card rounded-standard smooth-transition"
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Voice Queries</h3>
                  <p className="text-text-secondary">
                    Simply speak your question and get instant answers
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 8 }}
                className="flex items-start gap-4 p-6 glass-card rounded-standard smooth-transition"
              >
                <div className="w-12 h-12 rounded-xl gradient-bg-secondary flex items-center justify-center flex-shrink-0">
                  <ScanLine className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">Visual Scan</h3>
                  <p className="text-text-secondary">
                    Snap a photo of any problem and get step-by-step solutions
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative mt-8 md:mt-0"
          >
            <div className="rounded-large overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80" 
                alt="AI Technology"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <motion.div
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center shadow-xl z-10"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AISection;

