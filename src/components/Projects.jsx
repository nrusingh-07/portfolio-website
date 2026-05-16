import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { ExternalLink, MonitorPlay } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "Job Portal Web Application",
    description: "A comprehensive platform featuring authentication, role-based access for recruiters and candidates, built with Java, Spring Boot, and MySQL.",
    tech: ["Java", "Spring Boot", "MySQL", "React"],
    icon: <BriefcaseIcon />,
    github: "https://github.com/nrusingh-07/job-portal",
    demo: null
  },
  {
    title: "No-Code Website Builder",
    description: "An intuitive builder with drag-and-drop functionality, real-time preview, and AI-generated website structure capabilities.",
    tech: ["React", "Node.js", "Tailwind", "AI"],
    icon: <LayoutIcon />,
    github: null,
    demo: null
  },
  {
    title: "Customcore Living Project",
    description: "A responsive e-commerce style website for furniture and interior design, featuring product browsing and enquiry features.",
    tech: ["HTML", "CSS", "JavaScript", "Express"],
    icon: <HomeIcon />,
    github: "https://github.com/nrusingh-07/customcore-living-project-",
    demo: "https://customcore-living-project.vercel.app"
  },
  {
    title: "Tambo AI",
    description: "An AI-powered application built during the WeMakeDevs Hackathon to enhance productivity.",
    tech: ["React", "AI", "Tailwind CSS"],
    icon: <LayoutIcon />,
    github: "https://github.com/nrusingh-07/tambo-wemakedevs-project",
    demo: "https://tambo-wemakedevs-project.vercel.app"
  },
  {
    title: "Fullstack Email Scheduler",
    description: "A comprehensive full-stack application to automate and schedule email delivery efficiently.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    icon: <BriefcaseIcon />,
    github: "https://github.com/nrusingh-07/Full-stack-Email-Scheduler",
    demo: null
  },
  {
    title: "Employee Management System",
    description: "A robust backend system for managing employee records, authentication, and role-based access.",
    tech: ["Java", "Spring Boot", "MySQL", "Hibernate"],
    icon: <BriefcaseIcon />,
    github: "https://github.com/nrusingh-07/Employee-Management-system-using-springboot",
    demo: null
  },
  {
    title: "Accomplis AI",
    description: "An AI-driven project focused on intelligent automation and task accomplishment.",
    tech: ["React", "AI", "Tailwind CSS"],
    icon: <LayoutIcon />,
    github: "https://github.com/nrusingh-07/accomplis-ai-",
    demo: null
  }
];

function BriefcaseIcon() {
  return <svg className="w-12 h-12 text-accent mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
}

function LayoutIcon() {
  return <svg className="w-12 h-12 text-secondary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>;
}

function HomeIcon() {
  return <svg className="w-12 h-12 text-accent mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
}


const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-accent">Projects</span></h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Tilt
              key={index}
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              scale={1.02}
              transitionSpeed={2000}
              className="h-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-2xl p-6 group transition-all duration-300 flex flex-col h-full border border-white/5 hover:border-secondary/30 hover:shadow-[0_0_30px_rgba(251,139,36,0.15)] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-secondary/20 transition-all duration-500"></div>
                <div className="mb-6 flex justify-center relative z-10">
                  <div className="p-4 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-center group-hover:text-secondary transition-colors relative z-10">{project.title}</h3>
                <p className="text-gray-400 mb-6 flex-grow text-center text-sm leading-relaxed relative z-10">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 justify-center mb-6 relative z-10">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="text-xs font-medium px-2.5 py-1 bg-white/5 text-gray-300 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-center gap-6 pt-4 border-t border-white/10 mt-auto relative z-10 h-14 items-center">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm font-medium text-gray-400 hover:text-white transition-colors">
                      <FaGithub className="w-4 h-4 mr-1" /> Code
                    </a>
                  ) : (
                    <span className="flex items-center text-sm font-medium text-gray-600 cursor-not-allowed">
                      <FaGithub className="w-4 h-4 mr-1" /> Code
                    </span>
                  )}
                  
                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm font-medium text-gray-400 hover:text-secondary transition-colors">
                      <ExternalLink className="w-4 h-4 mr-1" /> Live Demo
                    </a>
                  ) : (
                    <span className="flex items-center text-sm font-medium text-gray-600 cursor-not-allowed">
                      <ExternalLink className="w-4 h-4 mr-1" /> Live Demo
                    </span>
                  )}
                </div>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
