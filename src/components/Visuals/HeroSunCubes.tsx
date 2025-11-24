import React from 'react';
import { motion } from 'framer-motion';

const HeroSunCubes: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden perspective-1000">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]" style={{ perspective: '1000px' }}>
        
        {/* Central Cube Cluster */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-32 h-32 -ml-16 -mt-16"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateX: 360, rotateY: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {/* Main Cube Faces */}
          <div className="absolute w-full h-full border border-green-400/30 bg-green-400/5" style={{ transform: 'translateZ(64px)' }} />
          <div className="absolute w-full h-full border border-green-400/30 bg-green-400/5" style={{ transform: 'rotateY(180deg) translateZ(64px)' }} />
          <div className="absolute w-full h-full border border-green-400/30 bg-green-400/5" style={{ transform: 'rotateY(90deg) translateZ(64px)' }} />
          <div className="absolute w-full h-full border border-green-400/30 bg-green-400/5" style={{ transform: 'rotateY(-90deg) translateZ(64px)' }} />
          <div className="absolute w-full h-full border border-green-400/30 bg-green-400/5" style={{ transform: 'rotateX(90deg) translateZ(64px)' }} />
          <div className="absolute w-full h-full border border-green-400/30 bg-green-400/5" style={{ transform: 'rotateX(-90deg) translateZ(64px)' }} />
          
          {/* Inner Cube (Smaller) */}
          <div className="absolute top-1/2 left-1/2 w-16 h-16 -ml-8 -mt-8" style={{ transformStyle: 'preserve-3d' }}>
             <div className="absolute w-full h-full border border-white/50 bg-white/10" style={{ transform: 'translateZ(32px)' }} />
             <div className="absolute w-full h-full border border-white/50 bg-white/10" style={{ transform: 'rotateY(180deg) translateZ(32px)' }} />
             <div className="absolute w-full h-full border border-white/50 bg-white/10" style={{ transform: 'rotateY(90deg) translateZ(32px)' }} />
             <div className="absolute w-full h-full border border-white/50 bg-white/10" style={{ transform: 'rotateY(-90deg) translateZ(32px)' }} />
             <div className="absolute w-full h-full border border-white/50 bg-white/10" style={{ transform: 'rotateX(90deg) translateZ(32px)' }} />
             <div className="absolute w-full h-full border border-white/50 bg-white/10" style={{ transform: 'rotateX(-90deg) translateZ(32px)' }} />
          </div>
        </motion.div>

        {/* Revolving Sun */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-full h-full -ml-[250px] -mt-[250px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <motion.div 
            className="absolute top-0 left-1/2 w-16 h-16 -ml-8 bg-orange-500 rounded-full blur-md shadow-[0_0_50px_rgba(255,165,0,0.6)]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        
        {/* Orbital Path Ring */}
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -ml-[250px] -mt-[250px] border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-[350px] h-[350px] -ml-[175px] -mt-[175px] border border-white/5 rounded-full" />

      </div>
    </div>
  );
};

export default HeroSunCubes;
