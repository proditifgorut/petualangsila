import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const MainMenu: React.FC = () => {
  return (
    <div className="min-h-screen bg-hero-pattern bg-cover bg-center flex flex-col items-center justify-center text-white p-4">
      <div className="absolute inset-0 bg-brand-dark bg-opacity-60"></div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center bg-black/30 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-2xl border border-white/20"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-brand-orange mb-4">
          Petualang<span className="text-brand-light">Pancasila</span>
        </h1>
        <p className="text-brand-teal mb-10 text-lg">Menu Utama</p>
        <div className="flex flex-col space-y-4 w-64 mx-auto">
          <Link to="/levels">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 12px rgb(238,108,77)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-brand-orange text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all"
            >
              Mulai Petualangan
            </motion.button>
          </Link>
          <Link to="/credits">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gray-200 text-brand-dark font-bold py-3 px-6 rounded-full shadow-lg transition-all"
            >
              Credits
            </motion.button>
          </Link>
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-brand-teal text-brand-dark font-bold py-3 px-6 rounded-full shadow-lg transition-all"
            >
              Kembali ke Landing Page
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default MainMenu;
