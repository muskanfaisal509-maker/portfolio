import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar } from 'lucide-react';
import { articles } from '../data/mockData';

export const BlogSection = ({ activeCategory }) => {
  // Filter articles based on active category
  const filteredArticles = activeCategory === 'All'
    ? articles
    : articles.filter(article => article.category === activeCategory);

  return (
    <div id="blogs" className="w-full flex flex-col gap-10 scroll-mt-28">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h2 className="font-outfit font-extrabold text-2xl tracking-wide uppercase text-slate-800 dark:text-slate-100">
          Articles &amp; Tutorials
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Showing {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'} in "{activeCategory}"
        </p>
      </div>

      <div className="flex flex-col gap-12">
        <AnimatePresence mode="popLayout">
          {filteredArticles.map((article, index) => (
            <motion.article
              key={article.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative flex flex-col gap-3 p-1 rounded-2xl transition-all"
            >
              {/* Meta information row */}
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 dark:text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
                <span>•</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase bg-slate-100 dark:bg-slate-800 text-brand-violet font-bold">
                  {article.category}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <a href="#" className="inline-block group-hover:text-brand-violet transition-colors">
                  <h3 className="font-outfit font-extrabold text-2xl text-slate-900 dark:text-white leading-tight">
                    {article.title}
                  </h3>
                </a>
                <p className="font-outfit font-medium text-[15px] text-brand-pink dark:text-brand-pink/90 mt-1">
                  {article.subtitle}
                </p>
              </div>

              {/* Excerpt */}
              <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {article.excerpt}
              </p>

              {/* Read More Link */}
              <div className="mt-2">
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-[15px] font-bold text-slate-900 dark:text-slate-100 group-hover:text-brand-violet group-hover:gap-2 transition-all"
                >
                  Read more
                  <ArrowRight className="w-4 h-4 text-brand-violet group-hover:text-brand-pink transition-colors" />
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
        
        {filteredArticles.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 px-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800"
          >
            <p className="text-slate-500 dark:text-slate-400 font-semibold">No articles found in this category.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-3 text-sm font-bold text-brand-violet hover:text-brand-pink transition-colors"
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
