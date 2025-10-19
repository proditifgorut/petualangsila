import React from 'react';
import { motion } from 'framer-motion';
import { levelsData } from '../data/levels';

const Levels: React.FC = () => {
  return (
    <section id="levels" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">
            Lima Sila, <span className="text-brand-orange">Lima Petualangan</span>
          </h2>
        </motion.div>
        <div className="max-w-4xl mx-auto space-y-4">
          {levelsData.map((level, index) => {
            const IconComponent = level.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-cream p-6 rounded-lg shadow-md border-l-4 border-brand-orange flex items-center space-x-6"
              >
                <div className={`flex-shrink-0 bg-brand-light p-3 rounded-full`}>
                  <IconComponent size={32} className={level.color} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-dark">{level.sila}</h3>
                  <p className="text-gray-600">{level.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Levels;
