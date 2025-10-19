import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center text-white bg-hero-pattern bg-cover bg-center">
      <div className="absolute inset-0 bg-brand-dark bg-opacity-50"></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 p-6"
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg">
          Jelajahi Nusantara, Tanamkan Nilai Pancasila!
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 drop-shadow-md">
          Bergabunglah dengan Adi dalam petualangan seru memahami makna 5 Sila Pancasila melalui misi dan tantangan yang mendidik.
        </p>
        <Link to="/menu">
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0px 0px 12px rgb(238,108,77)" }}
            whileTap={{ scale: 0.9 }}
            className="bg-brand-orange text-white font-bold py-3 px-10 text-lg rounded-full shadow-xl hover:bg-opacity-90 transition-all duration-300"
          >
            Main Sekarang
          </motion.button>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
