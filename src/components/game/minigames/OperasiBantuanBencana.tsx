import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { User, Apple, GlassWater, HeartPulse, LucideIcon } from 'lucide-react';

interface AidItem {
  id: 'food' | 'water' | 'medical';
  Icon: LucideIcon;
  color: string;
  name: string;
}

const aidItems: AidItem[] = [
  { id: 'food', Icon: Apple, color: 'text-red-500', name: 'Makanan' },
  { id: 'water', Icon: GlassWater, color: 'text-blue-500', name: 'Air' },
  { id: 'medical', Icon: HeartPulse, color: 'text-green-500', name: 'Obat' },
];

const initialVillagers = [
  { id: 1, need: 'water', name: 'Warga 1' },
  { id: 2, need: 'food', name: 'Warga 2' },
  { id: 3, need: 'medical', name: 'Warga 3' },
];

interface OperasiBantuanBencanaProps {
  onComplete: () => void;
}

const OperasiBantuanBencana: React.FC<OperasiBantuanBencanaProps> = ({ onComplete }) => {
  const [villagers, setVillagers] = useState(initialVillagers);
  const [currentVillagerIndex, setCurrentVillagerIndex] = useState(0);
  const [isWrongDrop, setIsWrongDrop] = useState(false);
  const [isCorrectDrop, setIsCorrectDrop] = useState(false);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  // Randomize villager order on component mount
  useEffect(() => {
    setVillagers(initialVillagers.sort(() => Math.random() - 0.5));
  }, []);

  const currentVillager = villagers[currentVillagerIndex];
  const NeedIcon = currentVillager ? aidItems.find(item => item.id === currentVillager.need)?.Icon : null;

  useEffect(() => {
    if (isCorrectDrop) {
      const timer = setTimeout(() => {
        if (currentVillagerIndex < villagers.length - 1) {
          setCurrentVillagerIndex(prev => prev + 1);
          setIsCorrectDrop(false);
        } else {
          onComplete();
        }
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isCorrectDrop, currentVillagerIndex, onComplete, villagers.length]);

  const handleDrop = (itemId: string, info: PanInfo) => {
    if (isCorrectDrop || !currentVillager) return;

    const dropZone = dropZoneRef.current;
    if (!dropZone) return;

    const { top, bottom, left, right } = dropZone.getBoundingClientRect();
    if (info.point.x > left && info.point.x < right && info.point.y > top && info.point.y < bottom) {
      if (itemId === currentVillager.need) {
        setIsCorrectDrop(true);
      } else {
        setIsWrongDrop(true);
        setTimeout(() => setIsWrongDrop(false), 500);
      }
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <p className="text-center text-gray-600 mb-6">
        Bantu warga yang membutuhkan dengan memberikan barang yang tepat.
      </p>
      
      <div className="relative w-full h-56 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {currentVillager && (
            <motion.div
              key={currentVillager.id}
              ref={dropZoneRef}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="w-48 h-48 flex flex-col items-center justify-center"
            >
              <motion.div
                animate={isWrongDrop ? { x: [0, -10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.5 }}
                className="relative p-4 bg-cream rounded-2xl border-2 border-gray-300 flex flex-col items-center shadow-md w-32"
              >
                <User size={64} className="text-brand-dark" />
                <p className="font-bold mt-2">{currentVillager.name}</p>
                
                <AnimatePresence>
                  {isCorrectDrop && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1.2 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 15, -15, 0] }}
                        transition={{ duration: 0.8, ease: "backOut" }}
                        className="text-green-500 text-5xl"
                      >
                        ❤️
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!isCorrectDrop && NeedIcon && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="absolute -top-4 -right-4 bg-white p-2 rounded-full shadow-lg border-2 border-brand-orange"
                  >
                    <NeedIcon size={24} className={aidItems.find(item => item.id === currentVillager.need)?.color} />
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-center items-center gap-6 h-24">
        {aidItems.map(item => (
          <motion.div
            key={item.id}
            drag
            dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
            dragElastic={0.8}
            onDragEnd={(event, info) => handleDrop(item.id, info)}
            dragSnapToOrigin
            className="p-4 bg-white rounded-full shadow-lg cursor-grab active:cursor-grabbing flex flex-col items-center gap-1 w-20 text-center"
            whileDrag={{ scale: 1.2, zIndex: 50 }}
          >
            <item.Icon size={32} className={item.color} />
            <span className="text-xs font-semibold">{item.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OperasiBantuanBencana;
