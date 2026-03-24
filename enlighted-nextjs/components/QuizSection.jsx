'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const QuizSection = () => {
  return (
    <section className="py-24 px-6 mb-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-large overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80" 
              alt="Smart Quizzes"
              className="w-full h-[500px] object-cover grayscale hover:grayscale-0 smooth-transition"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
              Smart Weekly <span className="gradient-text">Quizzes</span>
            </h2>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              Adaptive assessments that evolve with your learning pace, ensuring mastery 
              of every concept before moving forward.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-1">Concept Clustering</h3>
                  <p className="text-text-secondary">
                    AI groups related topics to strengthen understanding and retention
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-1">Adaptive Difficulty</h3>
                  <p className="text-text-secondary">
                    Questions adjust in real-time based on your performance
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;

