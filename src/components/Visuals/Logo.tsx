import React from 'react';
import { motion } from 'framer-motion';

const Logo: React.FC<{ className?: string }> = ({ className = "w-40 h-10" }) => {
  return (
    <motion.div 
      className={className}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >  
      <svg 
        viewBox="0 0 300 60" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-primary"
      >
        {/* Web Demon Signature - Sharp, Savage, Angular */}
        <motion.path
          d="
            M 10 10 L 20 50 L 35 15 L 50 50 L 60 10 
            M 70 30 C 65 30 65 50 80 50 L 85 35 
            M 95 5 L 95 50 C 115 50 115 30 95 30
            
            M 140 5 L 140 50 C 180 50 180 5 140 5
            M 190 30 C 185 30 185 50 200 50 L 205 35
            M 215 50 L 215 25 C 220 20 225 25 225 35 L 225 50 C 230 20 235 25 235 35 L 235 50
            M 250 35 C 245 35 245 50 255 50 C 265 50 265 35 255 35
            M 275 50 L 275 25 C 280 20 285 25 285 35 L 285 50
          "
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {/* Underline slash */}
        <motion.path
          d="M 5 55 L 295 45"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.5, duration: 0.5, ease: "easeOut" }}
        />
      </svg>
    </motion.div>
  );
};

export default Logo;
