import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building, Church, Moon, Star, Handshake } from 'lucide-react';

const items = [
  { id: 'church', Icon: Church, color: 'text-blue-500' },
  { id: 'moon', Icon: Moon, color: 'text-green-500' },
  { id: 'star', Icon: Star, color: 'text-yellow-500' },
  { id: 'handshake', Icon: Handshake, color: 'text-red-500' },
];

interface MembangunKerukunanProps {
  onComplete: () => void;
}

const MembangunKerukunan: React.FC<MembangunKerukunanProps> = ({ onComplete }) => {
  const [placedItems, setPlacedItems] = useState<string[]>([]);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const isCompleted = placedItems.length === items.length;

  useEffect(() => {
    if (isCompleted) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1500); // Wait 1.5 seconds before completing
      return () => clearTimeout(timer);
    }
  }, [isCompleted, onComplete]);

  const handleDrop = (itemId: string, event: MouseEvent | TouchEvent | PointerEvent) => {
    const dropZone = dropZoneRef.current;
    if (!dropZone || placedItems.includes(itemId)) return;
    
    // Simple check if it's dropped on the component
    setPlacedItems(prev => [...prev, itemId]);
  };

  return (
    <div className="w-full">
      <p className="text-center text-gray-600 mb-4">
        Seret simbol-simbol kerukunan ke Balai Desa untuk menyatukan warga!
      </p>
      
      <motion.div 
        ref={dropZoneRef}
        className="relative w-full h-48 bg-cream rounded-xl border-2 border-dashed border-gray-400 flex items-center justify-center mb-6"
      >
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <h3 className="text-2xl font-bold text-green-600">Kerukunan Tercipta!</h3>
            </motion.div>
          )}
        </AnimatePresence>
        
        {!isCompleted && <Building size={64} className="text-gray-300" />}

        {items.map(item => (
          placedItems.includes(item.id) && (
            <motion.div
              key={item.id}
              layoutId={item.id}
              className={`absolute p-2 bg-white rounded-full shadow-lg`}
              style={{ 
                // Position items in a circle inside the dropzone
                top: `calc(50% - 24px + ${Math.sin(items.indexOf(item) * (2 * Math.PI / items.length)) * 40}px)`,
                left: `calc(50% - 24px + ${Math.cos(items.indexOf(item) * (2 * Math.PI / items.length)) * 60}px)`,
              }}
            >
              <item.Icon size={32} className={item.color} />
            </motion.div>
          )
        ))}
      </motion.div>

      <div className="flex justify-center items-center gap-4 h-20">
        {items.map(item => (
          !placedItems.includes(item.id) && (
            <motion.div
              key={item.id}
              layoutId={item.id}
              drag
              dragConstraints={{ top: -200, left: -200, right: 200, bottom: 50 }}
              dragSnapToOrigin={placedItems.includes(item.id)}
              onDragEnd={(event) => handleDrop(item.id, event)}
              className="p-3 bg-white rounded-full shadow-md cursor-grab active:cursor-grabbing"
              whileDrag={{ scale: 1.2, zIndex: 50 }}
            >
              <item.Icon size={32} className={item.color} />
            </motion.div>
          )
        ))}
      </div>
    </div>
  );
};

export default MembangunKerukunan;
