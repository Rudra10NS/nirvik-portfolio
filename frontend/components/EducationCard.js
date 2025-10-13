'use client';

const EducationCard = ({ education }) => {
  return (
    <a 
      href={`/education/${education.id}`} 
      className="group block transition-all duration-500 hover:scale-105"
    >
      <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 shadow-xl hover:shadow-2xl hover:border-teal-500/30 transition-all duration-500 h-full relative">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="w-14 h-14 bg-white/10 rounded-lg flex items-center justify-center p-3 border border-gray-600/50 group-hover:border-teal-500/50 transition-colors">
              <img
                src={education.image || '/images/project-placeholder.jpg'}
                alt={education.institution}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
          </div>

          {/* Basic Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-1 bg-teal-500/20 text-teal-300 rounded-full text-xs font-medium border border-teal-500/30">
                {education.field}
              </span>
              {education.status && (
                <span className="px-2.5 py-1 bg-green-500/20 text-green-300 rounded-full text-xs font-medium border border-green-500/30">
                  {education.status}
                </span>
              )}
            </div>
            <h3 className="font-bold text-white text-lg group-hover:text-teal-300 transition-colors truncate">
              {education.degree}
            </h3>
            <p className="text-gray-400 text-sm truncate">{education.institution}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm mb-4 line-clamp-2 leading-relaxed">
          {education.description}
        </p>

        {/* Footer Meta */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-700/50">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{education.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{education.location}</span>
            </div>
          </div>
          
          {education.website && (
            <div className="flex items-center gap-1 text-teal-400 group-hover:text-teal-300 transition-colors">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>Visit</span>
            </div>
          )}
        </div>

        {/* Hover Effect Border */}
        <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-teal-500/0 via-teal-500/0 to-blue-500/0 group-hover:from-teal-500/10 group-hover:via-teal-500/5 group-hover:to-blue-500/10 transition-all duration-500 -z-10"></div>
      </div>
    </a>
  );
};

export default EducationCard;