import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Level } from '../../data/levels';
import { useNavigate } from 'react-router-dom';

interface LevelModalProps {
  level: Level;
  onClose: () => void;
}

const LevelModal: React.FC<LevelModalProps> = ({ level, onClose }) => {
  const IconComponent = level.icon;
  const navigate = useNavigate();

  const handleStartMission = () => {
    navigate(`/mission/${level.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.7, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.7, y: 50 }}
        transition={{ type: 'spring', damping: 15, stiffness: 200 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-brand-dark">
          <X size={24} />
        </button>
        
        <div className="flex items-center mb-4">
          <div className={`p-3 rounded-full bg-brand-light mr-4`}>
            <IconComponent size={32} className={level.color} />
          </div>
          <div>
            <p className="text-sm text-gray-500">{`Sila ke-${level.id}`}</p>
            <h2 className="text-2xl font-bold text-brand-dark">{level.sila}</h2>
          </div>
        </div>

        <div className="my-6">
          <h3 className="text-xl font-bold text-brand-orange mb-2">{level.title}</h3>
          <p className="text-gray-600 leading-relaxed">{level.longDescription}</p>
        </div>

        <div className="bg-cream p-4 rounded-lg text-sm space-y-2">
          <p><strong className="text-brand-dark">NPC:</strong> {level.npc}</p>
          <p><strong className="text-brand-dark">Hadiah:</strong> {level.reward}</p>
        </div>

        <button 
          onClick={handleStartMission}
          className="w-full mt-8 bg-brand-orange text-white font-bold py-3 rounded-full shadow-lg hover:bg-opacity-90 transition-all transform hover:scale-105"
        >
          Mulai Misi
        </button>
      </motion.div>
    </motion.div>
  );
};

export default LevelModal;
