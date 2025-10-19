import React, { useState } from 'react';
import GameSidebar from '../components/game/GameSidebar';
import LevelNode from '../components/game/LevelNode';
import LevelModal from '../components/game/LevelModal';
import { levelsData, Level } from '../data/levels';
import { AnimatePresence } from 'framer-motion';

const LevelSelection: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);

  return (
    <div className="flex flex-col md:flex-row h-screen bg-cream text-brand-dark overflow-hidden">
      <GameSidebar />
      <main className="flex-1 relative">
        <div className="absolute inset-0 bg-map-pattern bg-cover bg-center opacity-40"></div>
        <div className="relative w-full h-full">
          <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white/70 backdrop-blur-sm p-4 rounded-xl shadow-lg">
            <h1 className="text-2xl md:text-3xl font-bold text-brand-dark text-center">
              Pilih <span className="text-brand-orange">Petualanganmu</span>
            </h1>
          </div>
          
          {levelsData.map(level => (
            <LevelNode 
              key={level.id} 
              level={level} 
              onClick={() => setSelectedLevel(level)} 
            />
          ))}

          <AnimatePresence>
            {selectedLevel && (
              <LevelModal 
                level={selectedLevel} 
                onClose={() => setSelectedLevel(null)} 
              />
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default LevelSelection;
