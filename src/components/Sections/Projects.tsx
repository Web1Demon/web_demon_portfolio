import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  { id: 1, title: "Ethereal Finance", category: "Fintech", image: "linear-gradient(45deg, #1a1a1a, #2a1a1a)" },
  { id: 2, title: "Neon Nexus", category: "Web3", image: "linear-gradient(45deg, #0f0f0f, #1f1f1f)" },
  { id: 3, title: "Void Commerce", category: "E-commerce", image: "linear-gradient(45deg, #222, #333)" },
];

const Projects: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-32 px-6 md:px-20 relative z-10 bg-demon-black">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20 border-t border-demon-brown/20 pt-8 flex justify-between items-end"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-white">Selected Works</h2>
          <span className="font-mono text-xs text-demon-gold uppercase tracking-widest hidden md:block">
            2023 — 2025
          </span>
        </motion.div>

        <div className="flex flex-col">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative border-b border-white/10 py-12 cursor-none transition-colors hover:border-demon-gold/50"
            >
              <div className="flex justify-between items-baseline relative z-10">
                <h3 className="text-3xl md:text-5xl font-sans font-light text-gray-400 group-hover:text-white transition-colors duration-500">
                  {project.title}
                </h3>
                <span className="font-mono text-xs md:text-sm text-demon-brown group-hover:text-demon-gold transition-colors duration-500">
                  {project.category}
                </span>
              </div>

              {/* Cinematic Hover Reveal */}
              <AnimatePresence>
                {hoveredId === project.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95, x: 20 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute top-1/2 right-20 -translate-y-1/2 w-[300px] h-[200px] hidden lg:block pointer-events-none z-0"
                    style={{ background: project.image }}
                  >
                    <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
