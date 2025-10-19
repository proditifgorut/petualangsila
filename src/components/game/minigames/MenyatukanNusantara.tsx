import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, Shield, Gem, Tent, Anchor } from 'lucide-react';

const artifacts = [
  { id: 'sumatra', Icon: Anchor, color: 'text-orange-500', name: 'Maritim', targetId: 'sumatra' },
  { id: 'jawa', Icon: Gem, color: 'text-purple-500', name: 'Budaya', targetId: 'jawa' },
  { id: 'kalimantan', Icon: Tent, color: 'text-green-600', name: 'Hutan', targetId: 'kalimantan' },
  { id: 'sulawesi', Icon: Shield, color: 'text-red-600', name: 'Tradisi', targetId: 'sulawesi' },
  { id: 'papua', Icon: Feather, color: 'text-blue-500', name: 'Alam', targetId: 'papua' },
];

const targets = [
  { id: 'sumatra', position: { top: '35%', left: '15%' } },
  { id: 'jawa', position: { top: '70%', left: '40%' } },
  { id: 'kalimantan', position: { top: '35%', left: '50%' } },
  { id: 'sulawesi', position: { top: '50%', left: '70%' } },
  { id: 'papua', position: { top: '60%', left: '90%' } },
];

interface MenyatukanNusantaraProps {
  onComplete: () => void;
}

const MenyatukanNusantara: React.FC<MenyatukanNusantaraProps> = ({ onComplete }) => {
  const [placedArtifacts, setPlacedArtifacts] = useState<string[]>([]);
  const isCompleted = placedArtifacts.length === artifacts.length;

  useEffect(() => {
    if (isCompleted) {
      const timer = setTimeout(() => onComplete(), 1500);
      return () => clearTimeout(timer);
    }
  }, [isCompleted, onComplete]);

  const handleDrop = (artifact: typeof artifacts[0], info: any) => {
    const target = targets.find(t => t.id === artifact.targetId);
    if (!target) return;

    const dropZone = document.getElementById(`target-${target.id}`);
    if (!dropZone) return;

    const { top, bottom, left, right } = dropZone.getBoundingClientRect();
    if (info.point.x > left && info.point.x < right && info.point.y > top && info.point.y < bottom) {
      if (!placedArtifacts.includes(artifact.id)) {
        setPlacedArtifacts(prev => [...prev, artifact.id]);
      }
    }
  };

  return (
    <div className="w-full">
      <p className="text-center text-gray-600 mb-4">
        Satukan Nusantara dengan menempatkan setiap artefak budaya di pulau yang tepat!
      </p>

      <div className="relative w-full h-64 bg-map-pattern bg-contain bg-no-repeat bg-center opacity-50 mb-6">
        {targets.map(target => {
          const isPlaced = placedArtifacts.includes(target.id);
          const artifact = artifacts.find(a => a.id === target.id);
          return (
            <div
              key={target.id}
              id={`target-${target.id}`}
              className="absolute w-12 h-12 rounded-full border-2 border-dashed border-gray-400 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              style={{ top: target.position.top, left: target.position.left }}
            >
              {isPlaced && artifact && (
                <motion.div layoutId={artifact.id}>
                  <artifact.Icon size={32} className={artifact.color} />
                </motion.div>
              )}
            </div>
          );
        })}
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-white/70"
            >
              <h3 className="text-2xl font-bold text-green-600">Nusantara Bersatu!</h3>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-center items-center gap-4 h-20">
        {artifacts.map(artifact => (
          !placedArtifacts.includes(artifact.id) && (
            <motion.div
              key={artifact.id}
              layoutId={artifact.id}
              drag
              dragConstraints={{ top: -250, left: -200, right: 200, bottom: 50 }}
              onDragEnd={(e, info) => handleDrop(artifact, info)}
              dragSnapToOrigin
              className="p-3 bg-white rounded-full shadow-md cursor-grab active:cursor-grabbing flex flex-col items-center"
              whileDrag={{ scale: 1.2, zIndex: 50 }}
            >
              <artifact.Icon size={32} className={artifact.color} />
              <span className="text-xs font-bold">{artifact.name}</span>
            </motion.div>
          )
        ))}
      </div>
    </div>
  );
};

export default MenyatukanNusantara;
