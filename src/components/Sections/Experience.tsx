import React from 'react';
import { motion } from 'framer-motion';
import WaveAnimation from '../Visuals/WaveAnimation';
import { useTranslation } from 'react-i18next';

const Experience: React.FC = () => {
  const { t } = useTranslation();

  const experienceKeys = ['projectx', 'accessence', 'freelancer'];
  const techStacks = [
    ['DevOps', 'CI/CD', 'Kubernetes', 'NextJS'],
    ['React', 'NextJS', 'React Native'],
    ['JS', 'CSS', 'React', 'Laravel']
  ];

  return (
    <section id="experience" className="py-24 bg-dark-bg relative overflow-hidden">
      <WaveAnimation />
      
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/3">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-6 flex items-center"
            >
              <span className="text-sm font-mono text-gray-500 mr-4">03.</span>
              {t('experience.title')}
            </motion.h2>
          </div>
          
          <div className="md:w-2/3 space-y-12">
            {experienceKeys.map((key, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative pl-8 border-l border-white/10 hover:border-white/30 transition-colors"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.3 }}
                  className="absolute -left-1.5 top-2 w-3 h-3 bg-gray-600 rounded-full border-2 border-dark-bg group-hover:bg-white transition-colors" 
                />
                
                <h3 className="text-xl font-bold text-white mb-1">{t(`experience.items.${key}.role`)}</h3>
                <div className="flex flex-wrap gap-2 text-sm text-gray-400 mb-4 font-mono">
                  <span className="text-white">{t(`experience.items.${key}.company`)}</span>
                  <span>•</span>
                  <span>{t(`experience.items.${key}.period`)}</span>
                </div>
                
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {t(`experience.items.${key}.description`)}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {techStacks[index].map((tech) => (
                    <span key={tech} className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-gray-300 hover:bg-white/10 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
