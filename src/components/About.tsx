'use client';

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">About Me</h2>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Muhammad Shafiq is a passionate Jamstack Architect, Web3 Developer, and Generative AI Enthusiast, 
              currently pursuing a BS in Computer Science from the University of the People. He builds responsive, 
              scalable web applications and AI-driven solutions integrating modern web technologies with blockchain 
              and immersive experiences.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;