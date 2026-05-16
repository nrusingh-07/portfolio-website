import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const skillsData = [
  { category: 'Frontend', items: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Java', 'Spring Boot', 'Node.js', 'Express.js'] },
  { category: 'Database', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQL'] },
  { category: 'Tools & Others', items: ['Git', 'Docker', 'AWS Basics', 'Ubuntu', 'Vercel'] }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-dark/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My <span className="text-secondary">Skills</span></h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((skillGroup, index) => (
            <Tilt 
              key={index}
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={800}
              transitionSpeed={1500}
              scale={1.05}
              className="h-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl border-t-4 border-t-accent h-full relative overflow-hidden group border border-white/5 hover:border-accent/30 hover:shadow-[0_0_30px_rgba(217,3,104,0.15)] transition-all"
              >
                <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-all duration-500"></div>
                <h3 className="text-xl font-bold mb-6 text-center relative z-10">{skillGroup.category}</h3>
                <motion.div 
                  className="flex flex-wrap gap-3 justify-center relative z-10"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {skillGroup.items.map((skill, idx) => (
                    <motion.span
                      key={idx}
                      variants={itemVariants}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-gradient-to-r hover:from-accent/20 hover:to-secondary/20 hover:border-white/30 hover:text-white transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
