import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
            Tentang <span className="text-brand-orange">Petualang Pancasila</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            "Petualang Pancasila" adalah game petualangan edukasi 3D yang dirancang khusus untuk pelajar SD dan SMP. Pemain akan berperan sebagai Adi, seorang petualang cilik yang bersemangat, menjelajahi lima wilayah indah di Nusantara. Setiap wilayah merepresentasikan satu sila Pancasila, di mana Adi harus menyelesaikan misi-misi yang menanamkan nilai-nilai luhur bangsa.
          </p>
          <div className="flex justify-center">
            <img src="https://i.ibb.co/Kq53q1R/char-adi.png" alt="Karakter Adi" className="w-48 h-auto" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
