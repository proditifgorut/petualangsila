import React from 'react';
import { motion } from 'framer-motion';
import { Level } from '../../data/levels';
import { CheckCircle } from 'lucide-react';
import { useGame } from '../../context/GameContext';

interface LevelNodeProps {
  level: Level;
  onClick: () => void;
}

const LevelNode: React.FC<LevelNodeProps> = ({ level, onClick }) => {
  const IconComponent = level.icon;
  const { completedMissions } = useGame();
  const isCompleted = completedMissions.includes(level.id);

  return (
    <motion.div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
      style={{ top: level.position.top, left: level.position.left }}
      onClick={onClick}
      whileHover="hover"
      initial="initial"
    >
      <motion.div
        variants={{
          initial: { scale: 1 },
          hover: { scale: 1.2 },
        }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-brand-orange"
      >
        <IconComponent size={24} className={level.color} />
        {isCompleted && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full flex items-center justify-center border-2 border-white"
          >
            <CheckCircle size={16} />
          </motion.div>
        )}
      </motion.div>
      <motion.div
        variants={{
          initial: { opacity: 0, y: 10 },
          hover: { opacity: 1, y: 0 },
        }}
        className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-brand-dark text-white text-xs font-bold px-3 py-1 rounded-md shadow-md whitespace-nowrap"
      >
        {level.sila}
      </motion.div>
    </motion.div>
  );
};

export default LevelNode;
