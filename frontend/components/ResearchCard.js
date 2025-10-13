'use client';

import Link from 'next/link';

export default function ResearchCard({ research }) {
  return (
    <Link href={`/research/${research.id}`}>
      <div className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-teal-500/50 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img 
            src={research.image} 
            alt={research.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm font-medium backdrop-blur-sm">
              {research.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
            <span>{research.year}</span>
            <span>•</span>
            <span className="text-green-400">{research.status}</span>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-teal-400 transition-colors">
            {research.title}
          </h3>
          
          <p className="text-gray-400 mb-4 line-clamp-3 leading-relaxed">
            {research.abstract}
          </p>

          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-1">Supervised by</p>
            <p className="text-gray-300 text-sm">{research.supervisor}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {research.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-gray-700 text-gray-300 rounded-lg text-xs"
              >
                {tag}
              </span>
            ))}
            {research.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-700 text-gray-400 rounded-lg text-xs">
                +{research.tags.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}