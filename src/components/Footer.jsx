import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 pt-12 pb-8 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0">
            <Link to="home" smooth={true} duration={500} className="text-3xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent cursor-pointer">
              NPS.
            </Link>
            <p className="mt-2 text-gray-400 text-sm max-w-xs">
              Building robust and beautiful digital experiences from Odisha, India.
            </p>
          </div>

          <div className="flex space-x-6">
            <a href="https://github.com/nrusingh-07" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:-translate-y-1 transition-all duration-300">
              <span className="sr-only">GitHub</span>
              <FaGithub className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/nrusingh-prasad-990136384/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-secondary hover:-translate-y-1 transition-all duration-300">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin className="w-6 h-6" />
            </a>
            <a href="mailto:nrusinghprasad23@gmail.com" className="text-gray-400 hover:text-accent hover:-translate-y-1 transition-all duration-300">
              <span className="sr-only">Email</span>
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Nrusingh Prasad Swain. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center">
            Made with <Heart className="w-4 h-4 text-accent mx-1" /> and React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
