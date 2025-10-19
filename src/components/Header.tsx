import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'Tentang', to: 'about' },
  { name: 'Fitur', to: 'features' },
  { name: 'Level', to: 'levels' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-lg fixed top-0 left-0 right-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ScrollLink to="hero" smooth={true} duration={500} className="text-2xl font-bold text-brand-orange cursor-pointer">
            Pancasila<span className="text-brand-blue">Ventura</span>
          </ScrollLink>
        </motion.div>

        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <ScrollLink
              key={index}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-70}
              className="text-brand-dark hover:text-brand-orange transition-colors duration-300 font-semibold cursor-pointer"
            >
              {link.name}
            </ScrollLink>
          ))}
          <RouterLink to="/menu">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-orange text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300"
            >
              Mainkan
            </motion.button>
          </RouterLink>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-brand-dark focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white shadow-xl"
        >
          <div className="px-6 pt-2 pb-4 flex flex-col space-y-3">
            {navLinks.map((link, index) => (
              <ScrollLink
                key={index}
                to={link.to}
                smooth={true}
                duration={500}
                offset={-70}
                onClick={() => setIsOpen(false)}
                className="text-brand-dark hover:text-brand-orange transition-colors duration-300 font-semibold cursor-pointer py-2 text-center"
              >
                {link.name}
              </ScrollLink>
            ))}
            <RouterLink to="/menu" className="w-full" onClick={() => setIsOpen(false)}>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-orange text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300 w-full"
              >
                Mainkan
              </motion.button>
            </RouterLink>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
