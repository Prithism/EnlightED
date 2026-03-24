import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const AboutHero = () => {
  return (
    <section className="py-32 px-6 bg-gradient-to-br from-bg-light via-blue-50 to-teal-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tight leading-[1.1]">
            Empowering exceptional minds for a{' '}
            <span className="gradient-text">smarter tomorrow.</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            We're building the future of education, one student at a time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 glass-card rounded-standard p-10 max-w-3xl mx-auto"
        >
          <Quote className="w-12 h-12 text-blue-600 mb-4" />
          <p className="text-xl text-text-primary leading-relaxed italic">
            "Education is the most powerful weapon which you can use to change the world. 
            We're putting that power in the hands of every learner, powered by technology 
            that understands and adapts to their unique journey."
          </p>
          <p className="text-text-secondary mt-4 font-medium">— The Enlighted Team</p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
