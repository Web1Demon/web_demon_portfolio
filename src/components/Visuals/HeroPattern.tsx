import { motion } from 'framer-motion';

const HeroPattern: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        
        {/* Rotating Moiré-like layers */}
        <motion.rect 
          x="-50" y="-50" width="200" height="200" 
          fill="url(#grid)"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          style={{ originX: "50%", originY: "50%" }}
        />
        
        <motion.rect 
          x="-50" y="-50" width="200" height="200" 
          fill="url(#grid)"
          animate={{ rotate: -360, scale: 1.5 }}
          transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
          style={{ originX: "50%", originY: "50%", opacity: 0.5 }}
        />
        
        {/* Floating geometric shapes */}
        {[...Array(5)].map((_, i) => (
          <motion.circle
            key={i}
            cx={Math.random() * 100}
            cy={Math.random() * 100}
            r={Math.random() * 20 + 5}
            stroke="rgba(74, 222, 128, 0.2)"
            strokeWidth="0.2"
            fill="none"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.3, 0.1],
              x: [0, Math.random() * 20 - 10, 0],
              y: [0, Math.random() * 20 - 10, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default HeroPattern;
