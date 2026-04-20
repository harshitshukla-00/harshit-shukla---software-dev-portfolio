import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, X } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Hospital Management System',
    category: 'Full Stack',
    image: 'https://picsum.photos/seed/hospital/800/600',
    description: 'A comprehensive medical record system developed to streamline patient registration, doctor appointments, and billing processes. Features include role-based access control, real-time availability checking, and automated prescription generation.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'Thymeleaf', 'Hibernate'],
    link: '#',
    github: 'https://github.com/harshitshukla-00',
  },
  {
    id: 2,
    title: 'Smart Inventory Manager',
    category: 'Backend',
    image: 'https://picsum.photos/seed/inventory/800/600',
    description: 'A robust inventory control application designed to manage stock levels, track product movements across multiple warehouses, and generate low-stock alerts. Implemented optimized SQL queries for high-performance data retrieval.',
    tech: ['Java SE', 'JDBC', 'MySQL', 'Swing', 'Design Patterns'],
    link: '#',
    github: 'https://github.com/harshitshukla-00',
  },
  {
    id: 3,
    title: 'Academic Performance Tracker',
    category: 'Web App',
    image: 'https://picsum.photos/seed/grades/800/600',
    description: 'An interactive web portal for students and faculty to track academic progress. Includes features for grade submission, GPA calculation, and personalized performance analytics dashboards.',
    tech: ['JSP', 'Servlets', 'Bootstrap', 'MySQL', 'Apache Tomcat'],
    link: '#',
    github: 'https://github.com/harshitshukla-00',
  },
  {
    id: 4,
    title: 'Secure Chat Application',
    category: 'Networking',
    image: 'https://picsum.photos/seed/chat/800/600',
    description: 'A real-time messaging application utilizing socket programming to enable communication between multiple clients. Implemented basic encryption for secure data transfer and a user-friendly terminal-based interface.',
    tech: ['Java Networking', 'Socket IO', 'Multithreading', 'Encryption'],
    link: '#',
    github: 'https://github.com/harshitshukla-00',
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <span className="text-[10px] text-[#ff4e00] uppercase tracking-widest font-bold mb-2 block">Case Studies</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold">Featured Projects</h2>
          </div>
          <p className="text-gray-500 text-sm max-w-sm">
            A selection of my favorite projects, ranging from Java backends to full-stack academic experiments.
          </p>
        </div>

        {/* Filter Tabs Hidden */}
        {/* <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                filter === cat 
                  ? 'bg-[#ff4e00] text-white shadow-lg shadow-[#ff4e00]/20' 
                  : 'bg-slate-800/50 text-gray-500 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div> */}

        <div className="py-20 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[2.5rem] bg-white/[0.02]">
           <div className="w-16 h-16 rounded-2xl bg-[#ff4e00]/10 flex items-center justify-center mb-6">
              <span className="text-[#ff4e00] text-2xl font-bold animate-pulse">!</span>
           </div>
           <h3 className="text-2xl font-display font-bold mb-3">Updating Portfolio...</h3>
           <p className="text-slate-500 text-center max-w-sm mb-8">
              I'm currently updating my project list with my latest professional work.
              Come back soon to see my new case studies!
           </p>
           <a 
              href="#contact" 
              className="text-[#ff4e00] font-bold text-xs uppercase tracking-widest hover:text-white transition-colors"
           >
             Inquire about my work →
           </a>
        </div>

        {/* Project Grid and Modal Hidden */}
        {/* <motion.div 
          layout
          className="grid md:grid-cols-2 gap-8"
        >
          ...
        </motion.div> */}

        <AnimatePresence>
          {selectedProject && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[60]"
              />
              <motion.div
                layoutId={`project-${selectedProject.id}`}
                className="fixed inset-4 md:inset-x-20 md:inset-y-10 bg-slate-900 z-[70] rounded-3xl overflow-y-auto"
              >
                <div className="relative">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-6 right-6 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-10"
                  >
                    <X />
                  </button>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-[40vh] md:h-[60vh] object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-8 md:p-16 max-w-4xl mx-auto">
                    <span className="text-[#ff4e00] font-mono font-bold uppercase tracking-widest mb-4 block">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">{selectedProject.title}</h2>
                    
                    <div className="grid md:grid-cols-3 gap-12">
                      <div className="md:col-span-2">
                        <h4 className="text-xl font-bold mb-4 text-white">Project Overview</h4>
                        <p className="text-slate-400 text-lg leading-relaxed mb-8">
                          {selectedProject.description}
                        </p>
                      </div>
                      <div className="space-y-8">
                        <div>
                          <h4 className="text-sm font-bold uppercase text-slate-500 tracking-widest mb-4">Technologies</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedProject.tech.map((t) => (
                              <span key={t} className="px-4 py-2 rounded-xl bg-slate-800 text-sm">{t}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase text-slate-500 tracking-widest mb-4">Actions</h4>
                          <div className="flex flex-col gap-3">
                            {selectedProject.link !== '#' && (
                              <a 
                                href={selectedProject.link} 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-950 font-bold hover:bg-slate-200 transition-all"
                              >
                                Live Demo <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                            {selectedProject.github !== '#' && (
                              <a 
                                href={selectedProject.github} 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition-all border border-slate-700"
                              >
                                <Github className="w-4 h-4" /> View Code
                              </a>
                            )}
                            {selectedProject.link === '#' && selectedProject.github === '#' && (
                              <p className="text-xs text-slate-500 italic">Links are available upon request for security reasons.</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-16 pt-16 border-t border-slate-800 flex justify-center">
                       <button
                         onClick={() => setSelectedProject(null)}
                         className="px-8 py-4 rounded-full bg-[#ff4e00] hover:bg-[#ff8a00] text-white font-bold transition-all shadow-lg shadow-[#ff4e00]/20"
                       >
                         Close Project
                       </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
