import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Layers, X, Terminal, CheckCircle } from 'lucide-react';
import { Project } from '../types';
import { AnimatedFolder, FolderProject } from './ui/3d-folder';
import pjimage_1 from '../assets/images/greenstack.png';
import pjimage_2 from '../assets/images/info_ass.png';
import pjimage_3 from '../assets/images/expense.png';
import pjimage_4 from '../assets/images/benkyobox.png';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Web App' | 'Mobile App' | 'API' | 'Tool'>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  const categories: ('All' | 'Web App' | 'Mobile App' )[] = [
    'All', 'Web App', 'Mobile App', 
  ];

  const projects: Project[] = [
    {
      id: 'informational_assistance',
      title: 'Informational Assistance',
      category: 'Web App',
      description: 'Developed an educational web platform to help third-semester students access lecture materials, tutorial videos, and software tools in one centralized location. Built the application using HTML, CSS, Java Servlets, providing an organized and supportive learning environment for students.',
      longDescription: 'Developed an educational web platform to help third-semester students access lecture materials, tutorial videos, and software tools in one centralized location. Built the application using HTML, CSS, Java Servlets, providing an organized and supportive learning environment for students.',
      image: pjimage_2,
      tags: ['HTML', 'CSS', 'MySQL', 'Tomcat','Java Servlet' ],
      liveUrl: 'https://jolly-bienenstitch-9279c8.netlify.app/',
      githubUrl: 'https://github.com/waiyanhtet/ecommerce-react-node',
      featured: false
    },
    {
      id: 'greenstack',
      title: 'GreenStack',
      category: 'Web App',
      description: 'Developed a web-based platform that supports Myanmar farmers by providing agricultural information, crop recommendations, and a chatbot for answering farming-related questions. The system helps farmers make informed decisions and improve productivity through accessible digital assistance.',
      longDescription: 'Developed a web-based platform that supports Myanmar farmers by providing agricultural information, crop recommendations, and a chatbot for answering farming-related questions. The system helps farmers make informed decisions and improve productivity through accessible digital assistance.',
      image: pjimage_1,
      tags: ['React', 'TailwindCss', 'MongoDB', 'Python'],
      liveUrl: 'https://green-stack-frontend.vercel.app',
      githubUrl: 'https://github.com/Hsu-Lae-Waddy/GreenStack.git',
      featured: true
    },
    {
      id: 'xpense',
      title: 'Expense Tracker',
      category: 'Web App',
      description: 'Built an Expense Tracker Management System to help users keep track of their daily income and expenses. It allows easy recording, categorizing, and viewing of spending..',
      longDescription: 'Built an Expense Tracker Management System to help users keep track of their daily income and expenses. It allows easy recording, categorizing, and viewing of spending..',
      image: pjimage_3,
      tags: ['React', 'TypeScript', 'Python', 'Django', 'SQL lite'],
      liveUrl: 'https://weather-trends.example.com',
      githubUrl: 'https://github.com/QaraEzio/ExpenseTracker_Django.git',
      featured: false
    },
      {
      id: 'BenkyouBox',
      title: 'Japanese Learning App',
      category: 'Mobile App',
      description: 'Developed an educational web platform to help third-semester students access lecture materials, tutorial videos, and software tools in one centralized location. Built the application using HTML, CSS, Java Servlets, providing an organized and supportive learning environment for students.',
      longDescription: 'Developed an educational web platform to help third-semester students access lecture materials, tutorial videos, and software tools in one centralized location. Built the application using HTML, CSS, Java Servlets, providing an organized and supportive learning environment for students.',
      image: pjimage_4,
      tags: ['HTML', 'CSS', 'MySQL', 'Tomcat','Java Servlet' ],
      liveUrl: 'https://jolly-bienenstitch-9279c8.netlify.app/',
      githubUrl: 'https://github.com/waiyanhtet/ecommerce-react-node',
      featured: false
    },
    // {
    //   id: 'ucsy-helper',
    //   title: 'UCSY Student Helper Portal',
    //   category: 'Tool',
    //   description: 'Internal academic assistant utility for university students consolidating course timetables, credit tracking, and source materials files.',
    //   longDescription: 'An organic development built to assist fellow University of Computer Studies, Yangon (UCSY) students. Consolidates curriculum schedules, computes weighted GPA scales across semesters, and establishes a secure peer-to-peer catalog of lecture records and coding templates.',
    //   image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    //   tags: ['React', 'UCSY Resources', 'Local Storage', 'Fuzzy Search', 'Vite'],
    //   liveUrl: 'https://ucsy-portal.example.com',
    //   githubUrl: 'https://github.com/waiyanhtet/ucsy-student-helper',
    //   featured: true
    // },
    // {
    //   id: 'dev-docs-finder',
    //   title: 'DevDocs Search Engine',
    //   category: 'Tool',
    //   description: 'Instant local offline search compiler scanning documentation manifests with indexed caching vectors.',
    //   longDescription: 'An high-speed utility crafted to aid developer workflows. Utilizes deep client-side indexing and Web Workers to process over 50,000 code glossary entries in under 4ms, functioning completely offline without server-side compute relays.',
    //   image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    //   tags: ['TypeScript', 'Web Workers', 'Fuse.js', 'Offline Caching', 'Tailwind'],
    //   liveUrl: 'https://fast-docs.example.com',
    //   githubUrl: 'https://github.com/waiyanhtet/docs-search-engine',
    //   featured: false
    // }
  ];

  // Folder groupings filtered by selectedCategory
  const folderGroups = [
    {
      category: 'Web App' as const,
      title: 'Web Applications',
      projects: projects.filter((p) => p.category === 'Web App'),
    },
    {
      category: 'Mobile App' as const,
      title: 'Mobile Applications',
      projects: projects.filter((p) => p.category === 'Mobile App'),
    },
  ].filter(
    (group) =>
      group.projects.length > 0 &&
      (selectedCategory === 'All' || group.category === selectedCategory),
  );

  const handleViewProject = (folderProject: FolderProject) => {
    const found = projects.find((p) => p.id === folderProject.id);
    if (found) setActiveProjectModal(found);
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-white dark:bg-slate-900 z-10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="projects-header">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-slate-800 dark:text-slate-100 tracking-tight mb-4">
            Featured <span className="text-blue-400 font-bold">Projects</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans font-light text-base sm:text-lg leading-relaxed">
            A showcase of my recent work across various domains, from web applications to mobile apps and developer tools.
          </p>
        </div>

        {/* Categories Tab list (from design screenshot) */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="projects-categories-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-sans text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-400 text-white shadow-md shadow-blue-400/20 dark:bg-blue-500'
                  : 'bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200/70 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-700/70'
              }`}
              id={`tab-btn-${cat.toLowerCase().replace(' ', '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3D Animated Folders Showcase */}
        <div className="flex flex-wrap items-center justify-center gap-8" id="projects-grid">
          {folderGroups.map((group) => (
            <div key={group.category}>
              <AnimatedFolder
                title={group.title}
                projects={group.projects.map((p) => ({
                  id: p.id,
                  image: p.image,
                  title: p.title,
                }))}
                onViewProject={handleViewProject}
              />
            </div>
          ))}
        </div>

        {/* View All Projects on GitHub Button */}
        <div className="flex justify-center mt-14" id="view-all-github-wrapper">
          <a
            href="https://github.com/QaraEzio"
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-2.5 px-8 py-3.5 bg-white dark:bg-slate-800 border border-blue-300 hover:border-blue-400 text-blue-500 hover:text-blue-600 dark:text-blue-300 dark:hover:text-blue-200 rounded-xl hover:bg-blue-50/20 dark:hover:bg-blue-500/10 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer text-sm sm:text-base font-semibold"
            id="view-all-github-btn"
          >
            <Github className="w-5 h-5 text-blue-400 hover:text-blue-500" />
            <span>View All Projects on GitHub</span>
          </a>
        </div>

        {/* Project Details Modal Popover */}
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {activeProjectModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" id="project-detail-modal">
              {/* Backing backdrop screen with blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProjectModal(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              />

              {/* Dynamic dialog card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden w-full max-w-2xl shadow-2xl relative z-10 max-h-[90vh] flex flex-col"
              >
                {/* Header Graphic Cover */}
                <div className="relative max-h-56 overflow-hidden bg-slate-150 flex-shrink-0">
                  <img
                    src={activeProjectModal.image}
                    alt={activeProjectModal.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                  
                  {/* Close button inside image header context */}
                  <button
                    onClick={() => setActiveProjectModal(null)}
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/35 text-white p-2 rounded-full backdrop-blur-sm border border-white/20 transition-all duration-200 cursor-pointer"
                    aria-label="Close portal modal"
                    id="modal-close-icon-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-4 left-6 right-6 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-500/90 text-white rounded-full px-2.5 py-0.5 mb-2 inline-block">
                      {activeProjectModal.category}
                    </span>
                    <h3 className="font-display font-medium text-2xl sm:text-3xl tracking-tight leading-tight">
                      {activeProjectModal.title}
                    </h3>
                  </div>
                </div>

                {/* Content Inner Area Scroll */}
                <div className="p-6 overflow-y-auto space-y-6 flex-grow font-sans text-sm sm:text-base dark:text-slate-200">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center space-x-1.5 mb-2.5">
                      <Terminal className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                      <span>Architecture & Overview</span>
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                      {activeProjectModal.longDescription || activeProjectModal.description}
                    </p>
                  </div>

                  {/* Highlights Bullet points */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center space-x-1.5 mb-3">
                      <Layers className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                      <span>Key Technical Integrations</span>
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 dark:text-slate-300 font-light">
                      {activeProjectModal.tags.map((tag, idx) => (
                        <li key={tag} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span>Implemented <strong>{tag}</strong> patterns</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Source Control & Demos */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap justify-between items-center gap-4 flex-shrink-0">
                    {/* <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
                      <Code className="w-3.5 h-3.5" />
                      <span>Verified Sandbox Mock Release</span>
                    </div> */}

                    <div className="flex items-center space-x-3.5">
                      {activeProjectModal.githubUrl && (
                        <a
                          href={activeProjectModal.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center space-x-1.5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium text-sm border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                          id="modal-github-link"
                        >
                          <Github className="w-4 h-4" />
                          <span>Code repository</span>
                        </a>
                      )}
                      {activeProjectModal.liveUrl && (
                        <a
                          href={activeProjectModal.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center space-x-1.5 bg-blue-400 hover:bg-blue-500 text-white font-medium text-sm px-4 py-2 rounded-xl shadow-lg shadow-blue-400/25 hover:shadow-blue-500/35 transition-all duration-350"
                          style={{ backgroundColor: '#74b3e2' }}
                          id="modal-live-link"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Live launch demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            </div>
              )}
            </AnimatePresence>,
            document.body,
          )}

      </div>
    </section>
  );
}
