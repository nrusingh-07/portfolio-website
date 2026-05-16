import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Download, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background animated blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" style={{ animationDelay: '4s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-secondary font-medium tracking-wider uppercase text-sm mb-4 block">
              Welcome to my portfolio
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Hi, I'm <br className="md:hidden"/>
            <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent min-h-[80px] inline-block">
              <TypeAnimation
                sequence={[
                  'Nrusingh Prasad Swain',
                  1000,
                  'A Full Stack Developer',
                  1000,
                  'A React Specialist',
                  1000,
                  'A Java Enthusiast',
                  1000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </motion.h1>
          
          <motion.p 
            className="mt-4 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A passionate Full Stack Developer from Odisha, India, specializing in Java, React.js, and Spring Boot to build robust and beautiful digital experiences.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link 
              to="projects" 
              smooth={true} 
              duration={500}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-accent to-secondary text-white font-medium hover:shadow-lg hover:shadow-accent/30 transition-all flex items-center cursor-pointer group"
            >
              View My Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a 
              href="/Nrusingh_Prasad_Resume.pdf" 
              download="Nrusingh_Prasad_Resume.pdf"
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full glass text-white font-medium hover:bg-white/10 transition-all flex items-center"
            >
              <Download className="mr-2 w-5 h-5" />
              Download Resume
            </a>
          </motion.div>

          <motion.div 
            className="mt-12 flex justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <a href="https://github.com/nrusingh-07" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:text-accent hover:-translate-y-1 transition-all">
              <FaGithub className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/nrusingh-prasad-990136384/" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:text-secondary hover:-translate-y-1 transition-all">
              <FaLinkedin className="w-6 h-6" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
