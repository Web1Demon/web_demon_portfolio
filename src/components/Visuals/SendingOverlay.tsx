import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SendingOverlayProps {
  isSubmitting: boolean;
  isSubmitted: boolean;
  formData: {
    name: string;
    email: string;
    message: string;
  };
}

const SendingOverlay: React.FC<SendingOverlayProps> = ({ isSubmitting, isSubmitted, formData }) => {
  return (
    <AnimatePresence>
      {(isSubmitting || isSubmitted) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotateX: 20, y: 100 }}
            animate={
              isSubmitted
                ? { 
                    x: 1000, 
                    y: -1000, 
                    rotate: 45, 
                    scale: 0.5, 
                    opacity: 0 
                  }
                : { 
                    scale: 1, 
                    opacity: 1, 
                    rotateX: 0, 
                    y: 0 
                  }
            }
            transition={
              isSubmitted
                ? { duration: 0.8, ease: "easeIn" }
                : { type: "spring", damping: 20, stiffness: 100 }
            }
            className="relative w-full max-w-md perspective-1000"
          >
            {/* The Email Card */}
            <div className="bg-[#1e1e1e] border border-primary/20 rounded-xl overflow-hidden shadow-2xl transform-style-3d">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#1a1a1a] to-[#2d2d2d] p-6 border-b-2 border-green-400 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg">New Message</h3>
                  <p className="text-green-400 text-xs uppercase tracking-wider">Sending...</p>
                </div>
                {/* Stamp/Icon */}
                <div className="w-12 h-12 rounded-full bg-green-400/10 flex items-center justify-center border border-green-400/30">
                  <motion.svg 
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-6 h-6 text-green-400" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </motion.svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">From</span>
                  <div className="text-white font-mono text-sm bg-white/5 p-2 rounded border-l-2 border-green-400">
                    {formData.name} &lt;{formData.email}&gt;
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Message Preview</span>
                  <div className="text-gray-300 text-sm bg-white/5 p-3 rounded border border-white/10 min-h-[80px]">
                    {formData.message.length > 100 
                      ? formData.message.substring(0, 100) + '...' 
                      : formData.message}
                  </div>
                </div>
              </div>

              {/* Scanning Light Effect */}
              {!isSubmitted && (
                <motion.div
                  animate={{ top: ['-10%', '110%'] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="absolute left-0 right-0 h-20 bg-linear-to-b from-transparent via-green-400/10 to-transparent pointer-events-none"
                  style={{ top: '-10%' }}
                />
              )}
            </div>

            {/* Web Demon Character */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={
                isSubmitted
                  ? { 
                      x: 1000, 
                      y: -1000, 
                      opacity: 0,
                      scale: 0.5
                    }
                  : { 
                      opacity: 1, 
                      scale: 1,
                      x: [180, -180, -180, 180, 180],
                      y: [0, -50, 50, 0, 0],
                      rotateY: [0, 0, 180, 180, 0]
                    }
              }
              transition={
                isSubmitted
                  ? { duration: 0.8, ease: "easeIn" }
                  : { 
                      duration: 4, 
                      repeat: Infinity, 
                      ease: "linear",
                      times: [0, 0.25, 0.5, 0.75, 1]
                    }
              }
              className="absolute top-1/2 left-1/2 -ml-8 -mt-8 pointer-events-none z-20"
            >
              <div className="relative w-16 h-16">
                {/* Glow */}
                <div className="absolute inset-0 bg-green-500/30 blur-xl rounded-full animate-pulse" />
                
                {/* Demon SVG */}
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">
                  {/* Body */}
                  <path 
                    d="M50 30 C30 30 20 50 20 70 C20 90 35 95 50 95 C65 95 80 90 80 70 C80 50 70 30 50 30" 
                    fill="#1a1a1a" 
                    stroke="#4ade80" 
                    strokeWidth="2"
                  />
                  {/* Horns */}
                  <path d="M30 40 Q20 20 10 30" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
                  <path d="M70 40 Q80 20 90 30" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
                  
                  {/* Eyes */}
                  <motion.circle 
                    cx="35" cy="60" r="5" fill="#4ade80"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                  <motion.circle 
                    cx="65" cy="60" r="5" fill="#4ade80"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.2 }}
                  />
                  
                  {/* Smile */}
                  <path d="M40 75 Q50 80 60 75" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
                  
                  {/* Tail */}
                  <motion.path 
                    d="M80 70 Q95 70 90 85" 
                    fill="none" 
                    stroke="#4ade80" 
                    strokeWidth="2" 
                    strokeLinecap="round"
                    animate={{ d: ["M80 70 Q95 70 90 85", "M80 70 Q95 60 95 75", "M80 70 Q95 70 90 85"] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SendingOverlay;
