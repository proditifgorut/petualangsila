import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Level } from '../../data/levels';
import { PlayCircle } from 'lucide-react';
import Quiz from './Quiz';
import MembangunKerukunan from './minigames/MembangunKerukunan';
import OperasiBantuanBencana from './minigames/OperasiBantuanBencana';
import MenyatukanNusantara from './minigames/MenyatukanNusantara';

interface MissionGameplayProps {
  level: Level;
}

const MissionGameplay: React.FC<MissionGameplayProps> = ({ level }) => {
  const [missionCompleted, setMissionCompleted] = useState(false);

  const handleCompleteMission = () => {
    setMissionCompleted(true);
  };

  if (missionCompleted) {
    return <Quiz levelId={level.id} />;
  }

  const renderGameplay = () => {
    switch (level.id) {
      case 1:
        return <MembangunKerukunan onComplete={handleCompleteMission} />;
      case 2:
        return <OperasiBantuanBencana onComplete={handleCompleteMission} />;
      case 3:
        return <MenyatukanNusantara onComplete={handleCompleteMission} />;
      default:
        return (
          <>
            <div className="my-8 p-6 bg-cream rounded-lg min-h-[200px] flex items-center justify-center">
              <p className="text-gray-500 italic">
                Game interaktif untuk misi "{level.title}" akan muncul di sini.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg flex items-center justify-center gap-2 mx-auto"
              onClick={handleCompleteMission}
            >
              <PlayCircle size={20} />
              Selesaikan Misi (Dev)
            </motion.button>
          </>
        );
    }
  };

  return (
    <main className="flex-1 relative p-6 md:p-10 flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-map-pattern bg-cover bg-center opacity-20"></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10 text-center bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-xl max-w-2xl w-full"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-brand-orange mb-4">
          {level.title}
        </h1>
        {renderGameplay()}
      </motion.div>
    </main>
  );
};

export default MissionGameplay;
