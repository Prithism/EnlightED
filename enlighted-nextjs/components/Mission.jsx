'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Mission = () => {
  return (
    <section className="py-24 px-6 mb-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-large overflow-hidden shadow-2xl order-2 md:order-1"
          >
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80" 
              alt="Mission"
              className="w-full h-[500px] object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
              Our Mission
            </h2>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              We're on a mission to democratize access to world-class education. 
              By combining artificial intelligence with proven teaching methods, 
              we're creating learning experiences that adapt to every student's needs.
            </p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 rounded-standard bg-gradient-to-br from-teal-50 to-green-50 border-2 border-teal-200"
            >
              <p className="text-2xl font-bold text-text-primary leading-relaxed">
                "World-class learning for all."
              </p>
              <p className="text-text-secondary mt-3">
                This isn't just our tagline—it's our commitment to every student, 
                teacher, and parent who trusts us with their educational journey.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Mission;

