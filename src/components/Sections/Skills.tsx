import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: "React", level: "Expert" },
  { name: "TypeScript", level: "Expert" },
  { name: "Node.js", level: "Advanced" },
  { name: "Design", level: "Creative" },
  { name: "Native", level: "Mobile" },
  { name: "WebGL", level: "Intermediate" },
];

const Skills: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-20 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20 border-t border-demon-brown/20 pt-8 flex justify-between items-end"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-white">Capabilities</h2>
          <span className="font-mono text-xs text-demon-gold uppercase tracking-widest hidden md:block">
            Tech Stack
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative p-8 glass-panel rounded-sm overflow-hidden cursor-none"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-demon-brown/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-2xl font-sans font-light text-white mb-2 group-hover:text-demon-gold transition-colors">
                {skill.name}
              </h3>
              <p className="font-mono text-xs text-gray-500 uppercase tracking-wider">
                {skill.level}
              </p>
              
              <motion.div 
                className="absolute bottom-4 right-4 w-2 h-2 bg-demon-gold rounded-full opacity-0 group-hover:opacity-100"
                layoutId="skill-dot"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
