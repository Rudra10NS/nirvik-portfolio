'use client';
import { useState } from 'react';
import ProjectCard from './ProjectCard';

const ProjectTabs = ({ items }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', ...new Set(items.map(item => item.category))];
  
  const filteredProjects = activeCategory === 'All' 
    ? items 
    : items.filter(project => project.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-3 rounded-lg transition-all font-medium ${
              activeCategory === category
                ? 'bg-teal text-black shadow-lg shadow-teal/20'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="card p-8 max-w-md mx-auto">
            <p className="text-gray-400 text-lg">No projects found in {activeCategory} category.</p>
            <button 
              onClick={() => setActiveCategory('All')}
              className="mt-4 px-6 py-2 bg-teal text-black rounded-lg hover:bg-teal/90 transition-colors"
            >
              View All Projects
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectTabs;