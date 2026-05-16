import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const Achievements = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Milestones & <span className="text-accent">Achievements</span></h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-8 rounded-2xl flex items-start gap-6 hover:-translate-y-2 transition-transform duration-300 group"
          >
            <div className="p-4 bg-accent/20 rounded-full text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300 shrink-0">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">WeMakeDevs Hackathon Series</h3>
              <p className="text-gray-400 leading-relaxed">
                Actively participated in the WeMakeDevs Hackathon Series, contributing to collaborative projects, solving complex problems, and expanding my skill set in a competitive, fast-paced environment.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
