'use client';

const ProjectCard = ({ project }) => {
  return (
    <a 
      href={`/projects/${project._id}`} 
      className="card block hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:shadow-teal/10 border border-gray-700 hover:border-teal/30 group"
    >
      <div className="p-6">
        {/* Header with category and tags */}
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 bg-teal/20 text-teal rounded-full text-sm font-medium">
            {project.category}
          </span>
          {project.links && project.links.length > 0 && (
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>
          )}
        </div>

        {/* Project Title */}
        <h3 className="font-bold text-white text-xl mb-3 line-clamp-2 group-hover:text-teal transition-colors">
          {project.title}
        </h3>

        {/* Project Description */}
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4">
          {project.description}
        </p>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-700 text-gray-400 rounded text-xs">
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </a>
  );
};

export default ProjectCard;