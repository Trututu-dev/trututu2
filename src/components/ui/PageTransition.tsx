'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[9998] bg-bg flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center gap-6"
            >
              {/* Merging spheres loader */}
              <div className="relative w-16 h-8">
                <motion.div
                  animate={{ x: ['-50%', '0%'], opacity: [0.6, 1] }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="absolute left-0 top-0 w-8 h-8 rounded-full"
                  style={{ background: '#FF4400', filter: 'blur(1px)' }}
                />
                <motion.div
                  animate={{ x: ['50%', '0%'], opacity: [0.6, 1] }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="absolute right-0 top-0 w-8 h-8 rounded-full"
                  style={{ background: '#1677FF', filter: 'blur(1px)' }}
                />
              </div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-xs tracking-[0.4em] text-white/40 uppercase"
              >
                TRUTUTU
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.6, delay: loading ? 0 : 0.1 }}
      >
        {children}
      </motion.div>
    </>
  );
}
