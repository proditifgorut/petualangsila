import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-brand-dark text-brand-light py-6">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {currentYear} Petualang Pancasila. Semua Hak Cipta Dilindungi.</p>
        <p className="text-sm text-gray-400 mt-1">
          Dibuat dengan ❤️ untuk pendidikan Indonesia.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
