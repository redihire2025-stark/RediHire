import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers } from 'lucide-react';
import { useDesignVersion } from '../context/DesignVersionContext';

export const DesignVersionSwitcher: React.FC = () => {
  const { version, setVersion } = useDesignVersion();
  const [showLabel, setShowLabel] = useState(false);

  const toggleMobile = () => {
    const next = version === 'v1' ? 'v2' : 'v1';
    setVersion(next);
    setShowLabel(true);
    window.setTimeout(() => setShowLabel(false), 1500);
  };

  return (
    <>
      {/* Compact toggle for phones and tablets (avoids overlapping content on medium screens) */}
      <div className="xl:hidden fixed bottom-24 right-6 z-50 flex flex-col items-end gap-2">
        <AnimatePresence>
          {showLabel && (
            <motion.span
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-gray-900 text-white text-xs px-2.5 py-1 rounded-full shadow-lg"
            >
              {version === 'v1' ? 'Classic design' : 'New design'}
            </motion.span>
          )}
        </AnimatePresence>
        <motion.button
          onClick={toggleMobile}
          whileTap={{ scale: 0.9 }}
          className="w-11 h-11 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-primary"
        >
          <Layers className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Full pill for desktop screens */}
      <div className="hidden xl:flex fixed bottom-24 right-6 z-50 items-center bg-white rounded-full shadow-lg border border-gray-200 p-1 text-sm">
        <Layers className="w-4 h-4 text-gray-400 ml-2 mr-1" />
        <button
          onClick={() => setVersion('v1')}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            version === 'v1' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
          }`}
        >
          Classic
        </button>
        <button
          onClick={() => setVersion('v2')}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            version === 'v2' ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary'
          }`}
        >
          New
        </button>
      </div>
    </>
  );
};

export default DesignVersionSwitcher;
