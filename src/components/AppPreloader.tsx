import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'redihire-preloaded';

// Critical, above-the-fold assets across the site's entry points.
const CRITICAL_IMAGES = [
  '/Logo/v2logo.png',
  '/Logo/Logo.png',
  '/Logo/Rhirepro.png',
  '/Logo/Lutti.png',
  '/Logo/Eatup.png',
  '/Logo/RediOps.png',
  '/Logo/Claimsense.png',
  '/Logo/R_learn_new.png',
];

const MAX_WAIT_MS = 2500;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve(); // never block the site on a failed/missing asset
    img.src = src;
  });
}

export const AppPreloader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ready, setReady] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (ready) return;

    let cancelled = false;
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, MAX_WAIT_MS));
    const allImages = Promise.all(CRITICAL_IMAGES.map(preloadImage));

    Promise.race([allImages, timeout]).then(() => {
      if (cancelled) return;
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage failures (e.g. private browsing)
      }
      setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [ready]);

  return (
    <>
      {children}
      <AnimatePresence>
        {!ready && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center gap-4"
            >
              <img src="/Logo/v2logo.png" alt="Redihire" className="w-40 h-auto" />
              <motion.div
                className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AppPreloader;
