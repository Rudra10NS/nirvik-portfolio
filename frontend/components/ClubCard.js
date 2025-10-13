'use client';

import Link from 'next/link';

export default function ClubCard({ club }) {
  return (
    <Link href={`/clubs/${club.id}`}>
      <div className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-teal-500/50 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer p-6">
        <div className="flex gap-6 items-start">
          <div className="w-20 h-20 flex justify-center items-center rounded-2xl bg-gradient-to-br from-teal-500/20 to-blue-500/20 p-3 group-hover:scale-110 transition-transform duration-300">
            <img 
              src={club.image} 
              alt={club.title} 
              className="w-full h-full object-contain filter group-hover:brightness-110 transition-all"
              loading="lazy"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-bold text-white group-hover:text-teal-400 transition-colors text-lg">
                {club.title}
              </h3>
              <span className="px-2 py-1 bg-teal-500/20 text-teal-300 rounded-full text-xs font-medium">
                {club.role}
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-3">{club.period}</p>
            <ul className="space-y-2">
              {club.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start text-sm text-gray-300">
                  <span className="text-teal-400 mr-2 mt-1">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Link>
  );
}