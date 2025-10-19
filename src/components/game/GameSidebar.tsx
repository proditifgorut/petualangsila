import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { achievementsData } from '../../data/achievements';

const GameSidebar: React.FC = () => {
  const { score, unlockedAchievements } = useGame();

  return (
    <aside className="w-full md:w-72 bg-white p-6 flex-shrink-0 shadow-lg z-10 flex flex-col justify-between">
      <div>
        <div className="text-center mb-6">
          <img 
            src="https://i.ibb.co/Kq53q1R/char-adi.png" 
            alt="Adi, sang petualang"
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-brand-teal"
          />
          <h2 className="text-xl font-bold text-brand-dark">Adi</h2>
          <p className="text-sm text-gray-500">Petualang Muda</p>
        </div>

        <div className="bg-brand-light p-4 rounded-lg text-center mb-6">
          <p className="text-sm font-semibold text-brand-dark uppercase">Poin Pancasila</p>
          <p className="text-4xl font-bold text-brand-orange">{score.toLocaleString()}</p>
        </div>

        <div>
          <h3 className="font-bold mb-3 text-brand-dark">Pencapaian</h3>
          <ul className="space-y-2">
            {achievementsData.map((ach) => {
              const isUnlocked = unlockedAchievements.some(ua => ua.id === ach.id);
              const Icon = ach.icon;
              return (
                <li key={ach.id} className={`flex items-center p-2 rounded-md transition-opacity ${isUnlocked ? 'bg-cream' : 'bg-gray-200 opacity-60'}`}>
                  <div className="bg-white p-1 rounded-full mr-3">
                    <Icon size={20} className={isUnlocked ? ach.color : 'text-gray-400'} />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{isUnlocked ? ach.name : '???'}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <Link to="/menu">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-6 bg-brand-teal text-brand-dark font-bold py-3 px-4 rounded-full shadow-md flex items-center justify-center gap-2"
        >
          <ArrowLeft size={20} />
          Kembali ke Menu
        </motion.button>
      </Link>
    </aside>
  );
};

export default GameSidebar;
