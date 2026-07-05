import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Globe, Layout, Layers, Terminal, Server } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = ['All', 'Web Apps', 'Client Portfolios', 'Management Systems'];

const PROJECTS = [
  {
    id: 1,
    title: 'Zeriks',
    url: 'https://www.zeriks.com/',
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'Django'],
    category: 'Web Apps',
    description: 'A full-stack, enterprise-grade web application built to streamline operations and provide interactive user experiences with a high-performance Python Django backend.',
    gradient: 'from-blue-600 to-indigo-600',
    icon: <Globe className="w-5 h-5" />,
    mockupType: 'web'
  },
  {
    id: 2,
    title: 'Grab4Deals',
    url: 'https://grab4deals.com',
    tech: ['React.js', 'Tailwind CSS', 'Django'],
    category: 'Web Apps',
    description: 'Developed a robust promo codes and deals aggregator platform, featuring automated coupon validation, advanced category filtering, and real-time coupon tracking.',
    gradient: 'from-emerald-500 to-teal-600',
    icon: <Globe className="w-5 h-5" />,
    mockupType: 'web'
  },
  {
    id: 3,
    title: 'Izam Devs Portfolio',
    url: 'https://www.izamdevs.com',
    tech: ['React', 'Framer Motion', 'Tailwind CSS'],
    category: 'Client Portfolios',
    description: 'Crafted a highly interactive, ultra-premium portfolio website for Izam Devs, showcasing creative layout transitions, custom micro-animations, and dynamic showcases.',
    gradient: 'from-purple-600 to-pink-600',
    icon: <Layout className="w-5 h-5" />,
    mockupType: 'portfolio'
  },
  {
    id: 4,
    title: 'Token Management System',
    tech: ['React', 'Node.js', 'Tailwind CSS', 'SQLite'],
    category: 'Management Systems',
    description: 'A local real-time queue management system designed for medical and administrative clinics. Provides ticketing, screen alerts, and automated calling.',
    gradient: 'from-orange-500 to-red-500',
    icon: <Terminal className="w-5 h-5" />,
    mockupType: 'terminal'
  },
  {
    id: 5,
    title: 'Pharmacy Management System',
    tech: ['React', 'Python', 'Django', 'Tailwind CSS', 'PostgreSQL'],
    category: 'Management Systems',
    description: 'A local, offline-first management application for medical pharmacies. Features automated inventory tracking, invoice generation, and sales analytics.',
    gradient: 'from-sky-500 to-blue-600',
    icon: <Server className="w-5 h-5" />,
    mockupType: 'server'
  },
  {
    id: 6,
    title: 'Smart CRM Dashboard',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
    category: 'Management Systems',
    description: 'An interactive client relationship management dashboard featuring interactive data visualizations, analytics reports, and real-time alerts.',
    gradient: 'from-cyan-500 to-blue-500',
    icon: <Layers className="w-5 h-5" />,
    mockupType: 'dashboard'
  }
];

export const WorkSection = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState('All');

  const filteredProjects = PROJECTS.filter(project => {
    if (activeTab === 'All') return true;
    return project.category === activeTab;
  });

  return (
    <div 
      id="work" 
      className="w-full flex flex-col gap-10 scroll-mt-28"
    >
      {/* Section Header */}
      <div className="border-b border-slate-150/60 dark:border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <span className="font-outfit font-extrabold tracking-wider text-xs uppercase text-brand-pink border border-brand-pink/30 px-3 py-1 rounded-full bg-brand-pink/5 dark:bg-brand-pink/10 mb-3.5 inline-block">
            Featured Works
          </span>
          <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl tracking-tight bg-gradient-to-r from-slate-900 via-brand-indigo to-brand-violet dark:from-white dark:via-purple-300 dark:to-indigo-300 bg-clip-text text-transparent leading-none">
            Featured Projects
          </h2>
          <p className="text-slate-500 text-sm mt-2.5">
            Explore my latest web applications, client portfolios, and systems.
          </p>
        </div>

        {/* Filtering Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-900/60 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 self-start sm:self-end">
          {CATEGORIES.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-2 rounded-lg text-[11px] font-bold font-outfit transition-all duration-300 relative ${
                activeTab === tab 
                  ? isDark ? 'text-white' : 'text-slate-900' 
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
              }`}
            >
              {activeTab === tab && (
                <motion.span
                  layoutId="active-work-tab"
                  className="absolute inset-0 rounded-lg bg-white dark:bg-slate-800 shadow-sm"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Grid Layout for full-width page rendering */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: idx * 0.05 }}
              className={`group rounded-3xl border overflow-hidden flex flex-col justify-between h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5
                ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-350'}`}
            >
              <div>
                {/* Banner Graphics */}
                <div className={`h-40 bg-gradient-to-br ${project.gradient} p-4 relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent scale-150" />
                  
                  {/* Browser Mockup */}
                  <div className="w-11/12 h-5/6 bg-slate-900/90 rounded-t-xl border border-white/20 p-2 shadow-xl relative translate-y-3 group-hover:translate-y-1.5 transition-transform duration-300 flex flex-col gap-1.5 overflow-hidden">
                    <div className="flex items-center gap-1 border-b border-white/10 pb-1 shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
                      <div className="h-1.5 w-20 bg-white/10 rounded-sm ml-1.5" />
                    </div>
                    
                    <div className="flex-1 flex flex-col gap-1 text-[7px] text-white/40">
                      {project.mockupType === 'terminal' || project.mockupType === 'server' ? (
                        <div className="font-mono text-[6px] text-green-400/80 flex flex-col gap-0.5">
                          <div>$ npm run dev</div>
                          <div> listening on port 3000</div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1">
                          <div className="grid grid-cols-3 gap-1">
                            <div className="h-4 bg-white/10 rounded-sm" />
                            <div className="h-4 bg-white/10 rounded-sm" />
                            <div className="h-4 bg-white/10 rounded-sm" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-brand-pink">
                      {project.category}
                    </span>
                    <div className="text-slate-400 dark:text-slate-500">
                      {project.icon}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold mb-1.5 text-slate-800 dark:text-slate-100 group-hover:text-brand-indigo dark:group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed min-h-[54px]">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tech Badges & Link */}
              <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800/40">
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.tech.map(t => (
                    <span 
                      key={t}
                      className="px-2 py-0.5 text-[8.5px] font-bold rounded bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border border-slate-200/40 dark:border-slate-700/40"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-violet hover:text-brand-pink transition-colors cursor-pointer"
                  >
                    Visit Project <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
                    Local / Enterprise System
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
