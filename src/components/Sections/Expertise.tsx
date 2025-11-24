import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const codeSnippet = `
class Developer {
  constructor(name) {
    this.name = "Web Demon";
    this.role = "Software Engineer";
  }

  getSkills() {
    return [
      "React", "NextJS", 
      "React Native", "TypeScript",
      "PHP", "Laravel"
    ];
  }

  render() {
    return <AmazingExperience />;
  }
}
`;

const Expertise: React.FC = () => {
  const [selectedExpertise, setSelectedExpertise] = useState<number | null>(null);
  const { t } = useTranslation();

  const expertiseKeys = ['software', 'frontend', 'mobile'];

  return (
    <section id="expertise" className="py-24 bg-dark-bg relative overflow-hidden min-h-[800px]">
      {/* IDE Background Effect */}
      <div className="absolute top-0 right-0 w-full md:w-3/4 h-full opacity-10 pointer-events-none overflow-hidden select-none">
        <pre className="text-xs md:text-sm font-mono text-green-400 p-8 leading-relaxed">
          <code>{codeSnippet}</code>
        </pre>
      </div>

      <div className="container-custom relative z-10 h-full">
        <div className="flex flex-col md:flex-row gap-12 h-full">
          {/* Left Column - List */}
          <div className={`transition-all duration-500 ${selectedExpertise !== null ? 'md:w-1/2' : 'w-full'}`}>
            <div className="mb-12">
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-6 flex items-center"
              >
                <span className="text-sm font-mono text-secondary mr-4">01.</span>
                {t('expertise.title')}
              </motion.h2>
            </div>
            
            <div className="grid gap-8">
              {expertiseKeys.map((key, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  onClick={() => setSelectedExpertise(selectedExpertise === index ? null : index)}
                  whileHover={{ x: 10, backgroundColor: 'rgba(var(--color-primary), 0.03)' }}
                  className={`bg-dark-surface p-8 border transition-all group rounded-lg cursor-pointer ${
                    selectedExpertise === index ? 'border-green-500/50 bg-primary/5' : 'border-primary/5 hover:border-primary/20'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className={`text-xl font-bold transition-colors ${
                      selectedExpertise === index ? 'text-green-400' : 'text-primary group-hover:text-green-400'
                    }`}>
                      {t(`expertise.items.${key}.title`)}
                    </h3>
                    <span className={`transition-colors text-2xl ${
                      selectedExpertise === index ? 'text-green-400 rotate-90' : 'text-secondary group-hover:text-primary'
                    }`}>
                      &rarr;
                    </span>
                  </div>
                  <p className="text-secondary leading-relaxed">
                    {t(`expertise.items.${key}.description`)}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column - Newspaper Details */}
          <AnimatePresence>
            {selectedExpertise !== null && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="md:w-1/2 fixed md:relative top-20 md:top-0 right-0 bottom-0 w-full md:h-auto bg-[#f0e6d2] text-black p-8 md:p-12 shadow-2xl overflow-y-auto z-50 md:z-auto md:block"
                style={{ fontFamily: '"Times New Roman", Times, serif' }}
              >
                <div className="border-b-4 border-black mb-6 pb-2">
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-1 text-gray-600">The Daily Developer</h4>
                  <div className="flex justify-between items-end">
                    <h3 className="text-3xl md:text-4xl font-bold leading-none">
                      {t(`expertise.items.${expertiseKeys[selectedExpertise]}.title`)}
                    </h3>
                    <span className="text-xs font-mono">{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="columns-1 gap-8 text-lg leading-relaxed text-justify">
                  <p className="text-secondary leading-relaxed first-letter:text-4xl first-letter:font-bold first-letter:text-primary first-letter:mr-1 first-letter:float-left first-letter:-mt-2.5">
                    {t(`expertise.items.${expertiseKeys[selectedExpertise]}.details`)}
                  </p>
                </div>

                <div className="mt-18 pt-6 border-t border-black/20 text-center italic text-sm text-gray-600">
                  "Code is like humor. When you have to explain it, it's bad." – Cory House
                </div>
                
                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedExpertise(null); }}
                  className="absolute top-4 right-4 md:hidden p-2 bg-black text-white rounded-full"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
