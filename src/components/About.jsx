import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Mail, Briefcase } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-accent">Me</span></h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-8 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
            <h3 className="text-2xl font-bold mb-4">Get to know me!</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              I am a dedicated and detail-oriented Full Stack Developer with a strong foundation in modern web technologies. I recently completed comprehensive training in Java Full Stack Development and have hands-on experience building dynamic, responsive, and secure web applications.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My goal is to leverage my skills to create impactful software solutions while continuously learning and growing in the ever-evolving tech landscape.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="glass p-6 rounded-xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform">
              <User className="w-8 h-8 text-secondary mb-3" />
              <h4 className="font-bold text-lg">Name</h4>
              <p className="text-gray-400 text-sm mt-1">Nrusingh Prasad Swain</p>
            </div>
            
            <div className="glass p-6 rounded-xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform">
              <MapPin className="w-8 h-8 text-accent mb-3" />
              <h4 className="font-bold text-lg">Location</h4>
              <p className="text-gray-400 text-sm mt-1">Odisha, India</p>
            </div>

            <div className="glass p-6 rounded-xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform">
              <Briefcase className="w-8 h-8 text-secondary mb-3" />
              <h4 className="font-bold text-lg">Role</h4>
              <p className="text-gray-400 text-sm mt-1">Full Stack Developer</p>
            </div>

            <div className="glass p-6 rounded-xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform">
              <Mail className="w-8 h-8 text-accent mb-3" />
              <h4 className="font-bold text-lg">Email</h4>
              <p className="text-gray-400 text-sm mt-1 break-all">nrusinghprasad23@gmail.com</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
