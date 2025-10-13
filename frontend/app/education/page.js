'use client';

import EducationCard from '../../components/EducationCard';
import { educationData } from './data';

export default function EducationPage() {
  const educations = Object.values(educationData).sort((a, b) => {
    return new Date(b.endDate) - new Date(a.endDate);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-200 via-gray-100 to-slate-300 bg-clip-text text-transparent mb-4">
            Education Journey
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My academic path through institutions that shaped my knowledge and skills
          </p>
        </div>

        {/* Timeline Indicator */}
        <div className="relative mb-12">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-teal-500 to-blue-500 rounded-full"></div>
          
          {/* Education Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
            {educations.map((education, index) => (
              <div 
                key={education.id}
                className={`flex ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'}`}
              >
                <div className="max-w-md w-full">
                  <EducationCard education={education} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}