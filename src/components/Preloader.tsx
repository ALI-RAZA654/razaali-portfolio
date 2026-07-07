import React from 'react';
import { motion } from 'framer-motion';

const Preloader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0a0a0a]"
    >
      {/* Animated line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'left' }}
        className="h-[2px] w-48 bg-[#10b981] mb-6"
      />

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-2xl font-black tracking-[-0.04em] uppercase"
      >
        Raza <span className="text-[#10b981]">Ali</span>
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-semibold mt-3"
      >
        Loading Excellence
      </motion.p>
    </motion.div>
  );
};

export default Preloader;
