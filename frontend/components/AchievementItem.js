'use client';

const AchievementItem = ({ achievement }) => {
  return (
    <div className={`card flex gap-6 items-start p-6 transition-all duration-300 transform hover:scale-[1.02] ${
      achievement.highlight 
        ? 'bg-gradient-to-r from-teal-900/30 to-emerald-900/20 border-l-4 border-teal-400' 
        : 'hover:bg-gray-800/40'
    } rounded-xl border border-gray-700/50 shadow-lg`}>
      
      {/* Icon with gradient background */}
      <div className={`text-3xl flex-shrink-0 p-3 rounded-2xl ${
        achievement.highlight 
          ? 'bg-gradient-to-br from-teal-500 to-emerald-500' 
          : 'bg-gray-700'
      }`}>
        {achievement.icon}
      </div>

      {/* Content */}
      <div className="flex-grow">
        <div className="flex items-center gap-3 mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            achievement.highlight 
              ? 'bg-teal-500/20 text-teal-300' 
              : 'bg-gray-700 text-gray-300'
          }`}>
            {achievement.category}
          </span>
          <span className="text-gray-500">•</span>
          <span className="text-sm text-gray-400">{achievement.date}</span>
          {achievement.highlight && (
            <>
              <span className="text-gray-500">•</span>
              <span className="text-xs text-teal-300 font-medium">Featured</span>
            </>
          )}
        </div>

        <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
        <p className="text-sm text-teal-200 font-medium mb-1">{achievement.issuer}</p>
        <p className="text-gray-300 leading-relaxed mb-3">{achievement.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {achievement.tags.map((tag, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded-md text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AchievementItem;