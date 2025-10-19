import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Target, User, Gift } from 'lucide-react';
import { motion } from 'framer-motion';
import { Level } from '../../data/levels';

interface MissionSidebarProps {
  level: Level;
}

const MissionSidebar: React.FC<MissionSidebarProps> = ({ level }) => {
  const IconComponent = level.icon;

  return (
    <aside className="w-full md:w-80 bg-white p-6 flex-shrink-0 shadow-lg z-10 flex flex-col justify-between">
      <div>
        <div className="flex items-center mb-6">
          <div className={`p-3 rounded-full bg-brand-light mr-4`}>
            <IconComponent size={28} className={level.color} />
          </div>
          <div>
            <p className="text-sm text-gray-500">{`Sila ke-${level.id}`}</p>
            <h2 className="text-xl font-bold text-brand-dark">{level.sila}</h2>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-brand-dark flex items-center gap-2"><Target size={20} className="text-brand-orange" /> Misi Saat Ini</h3>
          <p className="text-gray-600 text-sm bg-cream p-3 rounded-lg">{level.longDescription}</p>
          
          <div className="text-sm space-y-2">
            <p className="flex items-center gap-2"><User size={16} /> <strong>NPC:</strong> {level.npc}</p>
            <p className="flex items-center gap-2"><Gift size={16} /> <strong>Hadiah:</strong> {level.reward}</p>
          </div>
        </div>
      </div>

      <Link to="/levels">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-6 bg-brand-teal text-brand-dark font-bold py-3 px-4 rounded-full shadow-md flex items-center justify-center gap-2"
        >
          <ArrowLeft size={20} />
          Kembali ke Peta
        </motion.button>
      </Link>
    </aside>
  );
};

export default MissionSidebar;
