'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'High School Teacher',
      avatar: 'https://i.pravatar.cc/150?img=1',
      quote: 'Enlighted has completely transformed how I engage with my students. The AI tools save me hours every week.',
    },
    {
      name: 'Michael Chen',
      role: 'Parent',
      avatar: 'https://i.pravatar.cc/150?img=2',
      quote: 'Finally, I can track my daughter\'s progress in real-time. The parent portal is incredibly intuitive.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'College Student',
      avatar: 'https://i.pravatar.cc/150?img=3',
      quote: 'The AI doubt assistant is like having a tutor available 24/7. It\'s helped me improve my grades significantly.',
    },
    {
      name: 'David Park',
      role: 'School Administrator',
      avatar: 'https://i.pravatar.cc/150?img=4',
      quote: 'The analytics dashboard gives us insights we never had before. It\'s revolutionizing our approach to education.',
    },
  ];

  return (
    <section className="py-24 px-6 bg-bg-light dark:bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight dark:text-white">
            Loved by Educators
          </h2>
          <p className="text-lg text-text-secondary dark:text-gray-400">
            See what our community has to say
          </p>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-standard p-8 min-w-[350px] snap-center flex-shrink-0"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-text-primary dark:text-gray-200 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <div className="font-bold dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary dark:text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

