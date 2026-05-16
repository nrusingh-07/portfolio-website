import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const experienceData = [
  {
    type: 'training',
    title: 'Software Engineer Intern',
    institution: 'KodNest Technologies',
    duration: '6 Months',
    description: 'Comprehensive training covering Java, Spring Boot, SQL, and backend development. Completed several mini projects to apply theoretical knowledge in practical scenarios.',
    icon: <Award className="w-6 h-6 text-white" />
  },
  {
    type: 'education',
    title: 'B.Tech in Computer Science and Engineering',
    institution: 'Government College of Engineering Kalahandi',
    duration: 'Graduated',
    description: 'CGPA: 7.14. Focused on core computer science concepts, programming, and software engineering principles.',
    icon: <GraduationCap className="w-6 h-6 text-white" />
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative bg-dark/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & <span className="text-secondary">Experience</span></h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l-2 border-white/10 ml-3 md:ml-1/2">
          {experienceData.map((item, index) => (
            <motion.div 
              key={index}
              className="mb-10 ml-8 md:ml-12 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <span className={`absolute -left-[45px] md:-left-[61px] flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full ring-4 ring-dark bg-gradient-to-r ${item.type === 'education' ? 'from-accent to-pink-500' : 'from-secondary to-yellow-500'}`}>
                {item.icon}
              </span>
              
              <div className="glass p-6 rounded-2xl hover:-translate-y-1 transition-transform">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <span className="flex items-center text-sm text-secondary mt-2 md:mt-0 font-medium">
                    <Calendar className="w-4 h-4 mr-1" />
                    {item.duration}
                  </span>
                </div>
                <h4 className="text-md text-gray-400 mb-4">{item.institution}</h4>
                <p className="text-gray-300 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
