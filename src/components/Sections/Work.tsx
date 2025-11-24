import React from 'react';
import { motion } from 'framer-motion';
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

  return (
    <section id="work" className="py-24 bg-brown-bg relative">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container-custom">
        <div className="flex flex-col md:flex-row gap-12 mb-16">
          <div className="md:w-1/3">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold flex items-center"
            >
              <span className="text-sm font-mono text-gray-500 mr-4">02.</span>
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
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group block relative overflow-hidden bg-dark-surface rounded-lg shadow-xl"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                />
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black/90 via-black/60 to-transparent">
                <p className="text-xs font-mono text-gray-300 mb-2">{project.category}</p>
                <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">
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
          <a href="#" className="text-sm font-mono text-gray-400 hover:text-white border-b border-transparent hover:border-white transition-all pb-1">
            View all projects &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Work;

