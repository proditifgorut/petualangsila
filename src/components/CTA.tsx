import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA: React.FC = () => {
  return (
    <section id="cta" className="py-20 bg-brand-blue text-white">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Berpetualang?</h2>
          <p className="text-lg text-brand-light max-w-2xl mx-auto mb-8">
            Download "Petualang Pancasila" sekarang dan mulailah perjalanan edukatifmu di Nusantara!
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/menu">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-orange w-full sm:w-auto text-white font-bold py-3 px-8 rounded-full shadow-lg flex items-center justify-center gap-2 transition-transform"
              >
                <Download size={20} />
                Download untuk PC
              </motion.button>
            </Link>
            <Link to="/menu">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-teal w-full sm:w-auto text-brand-dark font-bold py-3 px-8 rounded-full shadow-lg flex items-center justify-center gap-2 transition-transform"
              >
                <img src="https://i.ibb.co/7jZzZzY/google-play.png" alt="Google Play" className="w-5 h-5" />
                Dapatkan di Android
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
