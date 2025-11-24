import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const LanguageNotification: React.FC = () => {
  const { i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if the user has manually set a language preference before
    const hasManualPreference = localStorage.getItem('i18nextLng_manual');
    
    // If no manual preference is recorded, and we have a detected language, show notification
    // Note: i18next-browser-languagedetector stores in localStorage 'i18nextLng' usually.
    // We can check if we just loaded and it's the first time or if the user hasn't explicitly dismissed this.
    const hasDismissed = localStorage.getItem('language_notification_dismissed');

    if (!hasDismissed && !hasManualPreference) {
       // Simple delay to show after load
       const timer = setTimeout(() => setIsVisible(true), 1500);
       return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('language_notification_dismissed', 'true');
  };

  const handleManualSet = () => {
      // Mark that the user is aware/happy or wants to change. 
      // In a real app, this might open the switcher. 
      // For now, we just dismiss and maybe highlight the switcher (not implemented).
      // We will just dismiss it as "User acknowledged".
      setIsVisible(false);
      localStorage.setItem('language_notification_dismissed', 'true');
      // Optionally set a flag that they manually confirmed if needed, but dismissal is enough.
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: 50 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 50, x: 50 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm bg-dark-surface border border-white/10 rounded-lg shadow-2xl p-4"
        >
          <div className="flex items-start space-x-4">
            <div className="shrink-0">
              <span className="text-2xl">🌍</span>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-primary">
                Language Detected / 语言已检测
              </h3>
              <p className="mt-1 text-xs text-secondary">
                We've set the language to {i18n.language.toUpperCase()} based on your region.
                <br/>
                Is this correct?
              </p>
              <div className="mt-3 flex space-x-3">
                <button
                  onClick={handleManualSet}
                  className="text-xs bg-white/10 hover:bg-white/20 text-primary px-3 py-1.5 rounded transition-colors"
                >
                  Yes, keep it
                </button>
                <button
                  onClick={handleDismiss}
                  className="text-xs text-secondary hover:text-primary transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="shrink-0 text-secondary hover:text-primary transition-colors"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LanguageNotification;
