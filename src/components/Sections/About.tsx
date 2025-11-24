import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-20 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-6xl text-white mb-8">The Architect</h2>
          <div className="space-y-6 text-gray-400 font-sans leading-relaxed text-lg">
            <p>
              I am a Full-Stack Developer and React Native specialist operating at the intersection of 
              <span className="text-demon-gold"> logic</span> and <span className="text-demon-gold">aesthetics</span>.
            </p>
            <p>
              My philosophy is rooted in the belief that code is modern alchemy—transforming abstract logic 
              into tangible, emotional experiences. I don't just build websites; I construct digital sanctuaries.
            </p>
          </div>
        </motion.div>

        {/* Abstract Portrait / Lighting Effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative h-[500px] w-full bg-demon-black rounded-sm overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-demon-brown to-transparent opacity-40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-demon-gold rounded-full blur-[100px] opacity-20 animate-pulse" />
          
          {/* Placeholder for actual portrait or abstract representation */}
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="font-mono text-xs tracking-widest text-demon-brown-light uppercase rotate-90">
               Figure 01. Self
             </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
