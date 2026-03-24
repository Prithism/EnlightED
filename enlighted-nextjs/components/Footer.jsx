'use client';

import React from 'react';
import { Sparkles, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-section text-text-on-dark py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-blue-400" />
              <span className="text-xl font-bold">Enlighted</span>
            </div>
            <p className="text-text-on-dark/70 leading-relaxed">
              Empowering minds through intelligent learning experiences.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Product</h3>
            <ul className="space-y-2 text-text-on-dark/70">
              <li><a href="#" className="hover:text-text-on-dark smooth-transition">Features</a></li>
              <li><a href="#" className="hover:text-text-on-dark smooth-transition">Pricing</a></li>
              <li><a href="#" className="hover:text-text-on-dark smooth-transition">Demo</a></li>
              <li><a href="#" className="hover:text-text-on-dark smooth-transition">API</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-text-on-dark/70">
              <li><a href="#" className="hover:text-text-on-dark smooth-transition">About</a></li>
              <li><a href="#" className="hover:text-text-on-dark smooth-transition">Team</a></li>
              <li><a href="#" className="hover:text-text-on-dark smooth-transition">Careers</a></li>
              <li><a href="#" className="hover:text-text-on-dark smooth-transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 smooth-transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 smooth-transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 smooth-transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"></path>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 smooth-transition">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-on-dark/70 text-sm">
            © 2024 Enlighted. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-text-on-dark/70">
            <a href="#" className="hover:text-text-on-dark smooth-transition">Privacy Policy</a>
            <a href="#" className="hover:text-text-on-dark smooth-transition">Terms of Service</a>
            <a href="#" className="hover:text-text-on-dark smooth-transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

