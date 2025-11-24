import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const projects = [
  {
    title: 'Flight Local',
    category: 'Web Development',
    image: 'https://placehold.co/600x400/1a1a1a/ffffff?text=Flight+Local',
    link: '#',
  },
  {
    title: 'AI Lab Granada',
    category: 'Web Development',
    image: 'https://placehold.co/600x400/1a1a1a/ffffff?text=AI+Lab',
    link: '#',
  },
  {
    title: 'Tryotel App',
    category: 'Mobile App',
    image: 'https://placehold.co/600x400/1a1a1a/ffffff?text=Tryotel',
    link: '#',
  },
  {
    title: 'Khora Consulting',
    category: 'Web Development',
    image: 'https://placehold.co/600x400/1a1a1a/ffffff?text=Khora',
    link: '#',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const }
  }
};

const Work: React.FC = () => {
  const { t } = useTranslation();
  const [showLocked, setShowLocked] = useState(false);

  const handleProjectClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowLocked(true);
    setTimeout(() => setShowLocked(false), 3000);
  };

  return (
    <section id="work" className="py-24 bg-dark-bg relative">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      
      <div className="container-custom">
        <div className="flex flex-col md:flex-row gap-12 mb-16">
          <div className="md:w-1/3">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold flex items-center text-primary"
            >
              <span className="text-sm font-mono text-secondary mr-4">02.</span>
              {t('work.title')}
            </motion.h2>
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              onClick={handleProjectClick}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group block relative overflow-hidden bg-dark-surface rounded-lg shadow-xl cursor-not-allowed"
            >
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40 blur-sm" 
                />
                
                {/* Lock Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                    className="bg-dark-bg/80 p-4 rounded-full border border-primary/20 backdrop-blur-sm"
                  >
                    <svg 
                      className="w-8 h-8 text-primary" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </motion.div>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black/90 via-black/60 to-transparent">
                <p className="text-xs font-mono text-secondary mb-2">{project.category}</p>
                <h3 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
              </div>
            </motion.a>
          ))}
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <a href="#" className="text-sm font-mono text-secondary hover:text-primary border-b border-transparent hover:border-primary transition-all pb-1">
            View all projects &rarr;
          </a>
        </motion.div>
      </div>

      {/* Locked Notification Toast */}
      <AnimatePresence>
        {showLocked && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 bg-dark-surface border border-primary/20 text-primary px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3"
          >
            <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="font-mono text-sm">Project details are currently locked. Coming soon!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;

