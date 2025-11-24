import React from 'react';
import { motion } from 'framer-motion';

const WaveAnimation: React.FC = () => {
  return (
    <div className="absolute left-0 top-0 bottom-0 w-full md:w-1/3 overflow-hidden pointer-events-none opacity-40">
      {/* Grid/Line Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ 
             backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .3) 25%, rgba(255, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .3) 75%, rgba(255, 255, 255, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .3) 25%, rgba(255, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .3) 75%, rgba(255, 255, 255, .3) 76%, transparent 77%, transparent)',
             backgroundSize: '50px 50px'
           }} 
      />

      <svg
        className="h-full w-full relative z-10"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 0, 0, 0.2)" />
            <stop offset="20%" stopColor="rgba(255, 165, 0, 0.2)" />
            <stop offset="40%" stopColor="rgba(255, 255, 0, 0.2)" />
            <stop offset="60%" stopColor="rgba(0, 128, 0, 0.2)" />
            <stop offset="80%" stopColor="rgba(0, 0, 255, 0.2)" />
            <stop offset="100%" stopColor="rgba(75, 0, 130, 0.2)" />
          </linearGradient>
          <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(238, 130, 238, 0.2)" />
            <stop offset="50%" stopColor="rgba(75, 0, 130, 0.2)" />
            <stop offset="100%" stopColor="rgba(0, 0, 255, 0.2)" />
          </linearGradient>
        </defs>
        
        <motion.path
          d="M0,50 C20,40 40,60 60,50 C80,40 100,60 120,50 L120,100 L0,100 Z"
          fill="url(#waveGradient1)"
          animate={{
            d: [
              "M0,50 C20,45 40,55 60,50 C80,45 100,55 120,50 L120,100 L0,100 Z",
              "M0,50 C20,55 40,45 60,50 C80,55 100,45 120,50 L120,100 L0,100 Z",
              "M0,50 C20,45 40,55 60,50 C80,45 100,55 120,50 L120,100 L0,100 Z"
            ]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.path
          d="M0,50 C30,60 50,40 70,50 C90,60 110,40 130,50 L130,100 L0,100 Z"
          fill="url(#waveGradient2)"
          animate={{
            d: [
              "M0,50 C30,55 50,45 70,50 C90,55 110,45 130,50 L130,100 L0,100 Z",
              "M0,50 C30,45 50,55 70,50 C90,45 110,55 130,50 L130,100 L0,100 Z",
              "M0,50 C30,55 50,45 70,50 C90,55 110,45 130,50 L130,100 L0,100 Z"
            ]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </svg>
    </div>
  );
};

export default WaveAnimation;

