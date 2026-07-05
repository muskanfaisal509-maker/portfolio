import React from 'react';
import { categories, popularContent } from '../data/mockData';
import { ArrowRight, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export const Sidebar = ({ activeCategory, setActiveCategory }) => {
  return (
    <aside className="w-full flex flex-col gap-10 lg:sticky lg:top-8">
      {/* Category Section */}
      <div className="flex flex-col gap-4">
        <h3 className="font-outfit font-extrabold text-sm uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Browse by Category
        </h3>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-outfit border transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-violet to-brand-pink text-white border-transparent shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-brand-violet dark:hover:border-brand-violet hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Popular Content Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-brand-pink" />
          <h3 className="font-outfit font-extrabold text-sm uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Popular Content
          </h3>
        </div>
        
        <ul className="flex flex-col gap-3">
          {popularContent.map((item, index) => (
            <motion.li 
              key={item.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <a
                href={item.href}
                className="flex items-start gap-2 text-[15px] font-semibold text-slate-700 dark:text-slate-300 hover:text-brand-violet dark:hover:text-brand-violet transition-colors group"
              >
                <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-600 group-hover:text-brand-pink group-hover:translate-x-1 transition-all mt-0.5 shrink-0" />
                <span>{item.title}</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </aside>
  );
};
