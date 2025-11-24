import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useMemo } from 'react';

const HeroPattern: React.FC = () => {
  const { theme } = useTheme();

  // Memoize random values for nebula stars to prevent recalculation
  const nebulaStars = useMemo(() => 
    Array.from({ length: 20 }, () => ({
      cx: Math.random() * 100,
      cy: Math.random() * 100,
      r: Math.random() * 0.5 + 0.1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5
    })),
    []
  );

  // Memoize random values for matrix lines
  const matrixLines = useMemo(() =>
    Array.from({ length: 10 }, () => ({
      x: Math.random() * 100,
      duration: Math.random() * 5 + 2,
      delay: Math.random() * 5
    })),
    []
  );

  // Memoize random values for geometric shapes
  const geometricShapes = useMemo(() =>
    Array.from({ length: 5 }, () => ({
      cx: Math.random() * 100,
      cy: Math.random() * 100,
      r: Math.random() * 20 + 5,
      xOffset: Math.random() * 20 - 10,
      yOffset: Math.random() * 20 - 10,
      duration: 10 + Math.random() * 10
    })),
    []
  );

  const renderPattern = () => {
    switch (theme) {
      case 'light':
        return (
          <>
            <defs>
              <pattern id="dot-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="rgba(0,0,0,0.1)" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#dot-grid)" />
            <motion.circle
              cx="80" cy="20" r="30"
              fill="rgba(0,0,0,0.03)"
              animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
             <motion.circle
              cx="20" cy="80" r="40"
              fill="rgba(0,0,0,0.02)"
              animate={{ scale: [1, 1.2, 1], x: [0, 10, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        );

      case 'nebula':
        return (
          <>
            <defs>
              <radialGradient id="nebula-grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" stopColor="rgba(76, 29, 149, 0.3)" />
                <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
              </radialGradient>
            </defs>
            <motion.rect
              width="100" height="100"
              fill="url(#nebula-grad)"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            {nebulaStars.map((star, i) => (
              <motion.circle
                key={i}
                cx={star.cx}
                cy={star.cy}
                r={star.r}
                fill="white"
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: star.duration, repeat: Infinity, delay: star.delay }}
              />
            ))}
          </>
        );

      case 'matrix':
        return (
          <>
             <defs>
              <pattern id="matrix-lines" width="5" height="20" patternUnits="userSpaceOnUse">
                 <rect width="1" height="10" fill="rgba(0, 255, 0, 0.1)" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#matrix-lines)" opacity="0.3" />
            {matrixLines.map((line, i) => (
              <motion.rect
                key={i}
                x={line.x}
                y={-20}
                width="1"
                height="20"
                fill="rgba(0, 255, 0, 0.4)"
                animate={{ y: 120 }}
                transition={{ duration: line.duration, repeat: Infinity, ease: "linear", delay: line.delay }}
              />
            ))}
          </>
        );

      case 'camo':
        return (
          <>
            <defs>
              <filter id="camo-blur">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
              </filter>
            </defs>
            <g filter="url(#camo-blur)" opacity="0.4">
              <motion.path
                d="M0 0 Q 200 100 400 0 T 800 0 V 400 H 0 Z"
                fill="var(--color-dark-surface)"
                animate={{ d: ["M0 0 Q 200 100 400 0 T 800 0 V 400 H 0 Z", "M0 0 Q 200 150 400 50 T 800 0 V 400 H 0 Z", "M0 0 Q 200 100 400 0 T 800 0 V 400 H 0 Z"] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle cx="20" cy="30" r="15" fill="var(--color-accent)" opacity="0.4"
                animate={{ cx: ["20", "25", "20"], cy: ["30", "35", "30"] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle cx="80" cy="70" r="20" fill="var(--color-brown-bg)" opacity="0.4"
                animate={{ cx: ["80", "75", "80"], cy: ["70", "65", "70"] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M 10 10 Q 30 30 50 10 T 90 10"
                stroke="var(--color-secondary)"
                strokeWidth="2"
                fill="none"
                opacity="0.2"
                strokeLinecap="round"
                animate={{ d: ["M 10 10 Q 30 30 50 10 T 90 10", "M 10 15 Q 30 35 50 15 T 90 15", "M 10 10 Q 30 30 50 10 T 90 10"] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              />
            </g>
          </>
        );

      case 'geometric':
      default:
        return (
          <>
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="var(--color-grid)" strokeWidth="0.5"/>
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
            {geometricShapes.map((shape, i) => (
              <motion.circle
                key={i}
                cx={shape.cx}
                cy={shape.cy}
                r={shape.r}
                stroke="rgba(74, 222, 128, 0.2)"
                strokeWidth="0.2"
                fill="none"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.1, 0.3, 0.1],
                  x: [0, shape.xOffset, 0],
                  y: [0, shape.yOffset, 0],
                }}
                transition={{
                  duration: shape.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </>
        );
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {renderPattern()}
      </svg>
    </div>
  );
};

export default HeroPattern;
