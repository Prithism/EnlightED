import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const StudentParent = () => {
  const studentFeatures = [
    'Interactive learning modules',
    'AI-powered doubt resolution',
    'Gamified progress tracking',
    'Peer collaboration tools',
    'Personalized study plans',
  ];

  const parentFeatures = [
    'Real-time progress monitoring',
    'Detailed performance reports',
    'Direct teacher communication',
    'Attendance tracking',
    'Learning milestone alerts',
  ];

  return (
    <section className="py-24 px-6 bg-bg-soft">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">
            Built for Everyone
          </h2>
          <p className="text-lg text-text-secondary">
            Tailored experiences for students and parents alike
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-standard p-10"
          >
            <h3 className="text-3xl font-bold mb-6 gradient-text">For Students</h3>
            <div className="space-y-4">
              {studentFeatures.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-text-primary font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-standard p-10"
          >
            <h3 className="text-3xl font-bold mb-6 gradient-text">For Parents</h3>
            <div className="space-y-4">
              {parentFeatures.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-text-primary font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StudentParent;
