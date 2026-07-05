import React, { useState } from 'react';
import { BlogSection } from './BlogSection';
import { Sidebar } from './Sidebar';

export const MainLayout = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        {/* Left Column - Articles */}
        <div className="lg:col-span-2">
          <BlogSection activeCategory={activeCategory} />
        </div>
        
        {/* Right Column - Sidebar */}
        <div className="lg:col-span-1">
          <Sidebar 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory} 
          />
        </div>
      </div>
    </main>
  );
};
