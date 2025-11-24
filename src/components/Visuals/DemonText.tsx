import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const DemonText: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0.8, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 0.5]);

  return (
    <div className="py-20 overflow-hidden bg-dark-bg relative">
      <motion.div 
        style={{ x, opacity }}
        className="whitespace-nowrap"
      >
        <h2 className="text-[12vw] font-cyber font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-black stroke-primary leading-none select-none" style={{ WebkitTextStroke: '1px rgba(var(--color-primary), 0.1)' }}>
          WEB DEMON WEB DEMON
        </h2>
      </motion.div>
    </div>
  );
};

export default DemonText;
