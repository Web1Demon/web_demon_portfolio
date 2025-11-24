import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme, type Theme } from '../../context/ThemeContext';

const themes: { id: Theme; name: string; description: string; gradient: string }[] = [
  { 
    id: 'light', 
    name: 'Light', 
    description: 'Clean, crisp, and illuminated.', 
    gradient: 'bg-gradient-to-br from-gray-100 to-white' 
  },
  { 
    id: 'geometric', 
    name: 'Geometric', 
    description: 'Structured chaos in monochrome.', 
    gradient: 'bg-gradient-to-br from-zinc-900 to-black' 
  },
  { 
    id: 'nebula', 
    name: 'Nebula', 
    description: 'Deep cosmic vibes and stardust.', 
    gradient: 'bg-gradient-to-br from-indigo-900 to-purple-900' 
  },
  { 
    id: 'matrix', 
    name: 'Matrix', 
    description: 'The code is the reality.', 
    gradient: 'bg-gradient-to-br from-green-900 to-black' 
  },
  { 
    id: 'camo', 
    name: 'Tactical', 
    description: 'Stealth mode engaged.', 
    gradient: 'bg-gradient-to-br from-[#4b5320] to-[#1a1c16]' 
  },
];

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  return (
    <>
      {/* Desktop Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="hidden md:block p-2 rounded-lg bg-primary/5 hover:bg-primary/10 text-primary transition-colors border border-primary/10"
        aria-label="Open theme settings"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      </button>

      {/* Mobile Toggle & Picker - Portaled to avoid Header transform issues */}
      {createPortal(
        <div className="md:hidden fixed right-2 top-1/2 -translate-y-1/2 z-[9999] flex flex-col items-end gap-2 pointer-events-auto">
          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-3 rounded-full bg-dark-surface/80 backdrop-blur-md border border-primary/20 text-primary shadow-lg"
          >
            <svg className={`w-6 h-6 transition-transform duration-300 ${isMobileOpen ? 'rotate-45' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              )}
            </svg>
          </button>

          {/* Mobile Color Strip */}
          <AnimatePresence>
            {isMobileOpen && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.8 }}
                className="flex flex-col gap-3 p-2 rounded-full bg-dark-surface/30 backdrop-blur-md border border-primary/10 shadow-lg mt-2"
              >
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`w-8 h-8 rounded-full ${t.gradient} border-2 transition-all duration-300 shadow-sm ${
                      theme === t.id 
                        ? 'border-primary scale-110 shadow-primary/50' 
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`Select ${t.name} theme`}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>,
        document.body
      )}

      {/* Desktop Side Panel - Portaled */}
      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
              />

              {/* Side Panel */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 h-full w-80 bg-dark-surface/95 backdrop-blur-xl border-l border-primary/10 shadow-2xl z-[101] p-6 overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-bold text-primary font-display">Select Reality</h2>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-primary/10 rounded-full text-secondary hover:text-primary transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-4">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleThemeChange(t.id)}
                      className={`w-full group relative overflow-hidden rounded-xl border-2 transition-all duration-300 text-left ${
                        theme === t.id 
                          ? 'border-primary scale-[1.02] shadow-lg shadow-primary/10' 
                          : 'border-transparent hover:border-primary/30 hover:scale-[1.01]'
                      }`}
                    >
                      {/* Background Preview */}
                      <div className={`absolute inset-0 ${t.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
                      
                      <div className="relative p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className={`font-bold ${theme === t.id ? 'text-primary' : 'text-secondary group-hover:text-primary'}`}>
                            {t.name}
                          </span>
                          {theme === t.id && (
                            <motion.div
                              layoutId="active-theme"
                              className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]"
                            />
                          )}
                        </div>
                        <p className="text-xs text-secondary/80">{t.description}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-12 pt-8 border-t border-primary/10">
                  <p className="text-xs text-center text-secondary">
                    Why live in someone's reality...When you can create yours?
                  </p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default ThemeSwitcher;
