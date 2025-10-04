'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Education</h2>
          <div className="bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 md:p-8">
            <div className="flex items-start pb-6 border-b border-gray-200 dark:border-gray-600 last:border-0 last:pb-0">
              <div className="mr-4 mt-1">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">BS in Computer Science (in progress)</h3>
                <p className="text-lg text-blue-600 dark:text-blue-400">University of the People</p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">Expected completion: TBD</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;