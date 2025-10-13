'use client';

import Link from 'next/link';

function ExperienceCard({ experience }) {
  return (
    <Link href={`/experience/${experience.id}`}>
      <div className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer p-6 h-full">
        <div className="flex gap-6 items-start">
          <div className="w-16 h-16 flex justify-center items-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3 group-hover:scale-110 transition-transform duration-300">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
         
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors text-lg">
                {experience.title}
              </h3>
              <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium">
                {experience.badge}
              </span>
            </div>
           
            <p className="text-gray-300 text-sm font-medium mb-1">{experience.subtitle}</p>
            <p className="text-blue-400 text-sm mb-3">{experience.period}</p>
           
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              {experience.description}
            </p>
           
            <div className="flex items-center justify-between pt-3 border-t border-gray-700/50">
              <span className="text-gray-500 text-sm group-hover:text-blue-400 transition-colors">
                View details
              </span>
              <div className="text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

const experiences = [
  {
    id: 'ta-bracu',
    title: 'Undergraduate Teaching Assistant',
    subtitle: 'Department of Computer Science & Engineering, BRAC University',
    description: 'Facilitated learning and provided academic support across fundamental computer science courses, helping students build strong programming and analytical foundations.',
    period: 'June 2024 - September 2025',
    badge: 'Teaching',
  }
];

export default function ExperiencePage() {
  return (
    <div className="space-y-12 max-w-6xl mx-auto px-4">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <span className="text-blue-400 text-sm font-medium">Professional Journey</span>
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
          Experiences
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          My professional journey and contributions in computer science education and mentoring
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <ExperienceCard experience={experiences[0]} />
      </div>
    </div>
  );
}