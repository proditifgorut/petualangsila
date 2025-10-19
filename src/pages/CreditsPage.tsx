import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Code, Palette, Heart } from 'lucide-react';

const CreditsPage: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-8 md:p-12 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-brand-orange mb-4">
          Credits
        </h1>
        <p className="text-gray-600 mb-8">
          Terima kasih telah bermain "Petualang Pancasila"!
        </p>

        <div className="space-y-6 text-left">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-brand-light rounded-full mt-1">
              <Heart size={24} className="text-brand-orange" />
            </div>
            <div>
              <h2 className="font-bold text-xl text-brand-dark">Konsep & Desain</h2>
              <p className="text-gray-600">Dibuat dengan semangat untuk pendidikan Indonesia.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-2 bg-brand-light rounded-full mt-1">
              <Code size={24} className="text-brand-blue" />
            </div>
            <div>
              <h2 className="font-bold text-xl text-brand-dark">Teknologi</h2>
              <ul className="list-disc list-inside text-gray-600">
                <li>React & TypeScript</li>
                <li>Vite</li>
                <li>Tailwind CSS</li>
                <li>Framer Motion</li>
                <li>Lucide Icons</li>
              </ul>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-2 bg-brand-light rounded-full mt-1">
              <Palette size={24} className="text-brand-teal" />
            </div>
            <div>
              <h2 className="font-bold text-xl text-brand-dark">Aset Grafis</h2>
              <p className="text-gray-600">Gambar karakter dan latar dibuat oleh tim "Petualang Pancasila". Ikon oleh Lucide.</p>
            </div>
          </div>
        </div>

        <p className="mt-10 text-sm text-gray-500">
          &copy; {currentYear} Petualang Pancasila. All Rights Reserved.
        </p>

        <Link to="/menu" className="inline-block mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-teal text-brand-dark font-bold py-3 px-6 rounded-full shadow-md flex items-center justify-center gap-2"
          >
            <ArrowLeft size={20} />
            Kembali ke Menu
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
};

export default CreditsPage;
