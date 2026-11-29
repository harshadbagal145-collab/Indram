import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONTACT } from '../data/indramData';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#3D0606] text-[#FAF4E8]"
        >
          <motion.svg
            viewBox="0 0 120 84"
            fill="none"
            className="w-24 h-20 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <motion.path
              d="M60 8C48 24 44 42 48 58C52 50 56 46 60 46C64 46 68 50 72 58C76 42 72 24 60 8Z"
              stroke="#DFBE6F"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, ease: 'easeInOut' }}
            />
            <motion.path
              d="M48 58C38 54 28 46 22 34C28 38 35 42 42 49M72 58C82 54 92 46 98 34C92 38 85 42 78 49"
              stroke="#DFBE6F"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeInOut' }}
            />
            <motion.line
              x1="18"
              y1="70"
              x2="102"
              y2="70"
              stroke="#DFBE6F"
              strokeWidth="1.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            />
          </motion.svg>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center"
          >
            <p className="font-serif text-4xl tracking-[0.28em] text-[#DFBE6F] font-semibold">
              {BRAND_CONTACT.brandName}
            </p>
            <p className="mt-1.5 text-[11px] tracking-[0.3em] uppercase text-[#FAF4E8]/70">
              Thoughtfully Crafted • Beautifully Packed
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
