'use client';

import { useState } from 'react';
import AchievementItem from '../../components/AchievementItem';
import { achievementsData } from './data';

export default function AchievementsPage() {
  const [filter, setFilter] = useState('all');
  
  const categories = ['all', 'International Competition', 'Academic Achievement', 'Research & Innovation', 'Technical Innovation', 'Leadership & Management', 'Community Service'];

  const filteredAchievements = achievementsData
    .filter(achievement => 
      filter === 'all' || achievement.category === filter
    )
    .sort((a, b) => parseInt(b.date) - parseInt(a.date));

  const featuredAchievements = achievementsData.filter(a => a.highlight);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-300 via-gray-200 to-slate-400 bg-clip-text text-transparent mb-4">
            Achievements & Milestones
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A journey of continuous growth, innovation, and impact across academia, technology, and community leadership
          </p>
        </div>

        {/* Featured Section */}
        {featuredAchievements.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-teal-400">⭐</span>
              Featured Achievements
            </h2>
            <div className="grid gap-6">
              {featuredAchievements.map((achievement) => (
                <AchievementItem key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/25'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category === 'all' ? 'All Achievements' : category}
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="space-y-6">
          {filteredAchievements.map((achievement) => (
            <AchievementItem key={achievement.id} achievement={achievement} />
          ))}
        </div>

        {/* Stats Summary */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-teal-400 mb-2">{achievementsData.length}+</div>
            <div className="text-gray-400">Total Achievements</div>
          </div>
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-emerald-400 mb-2">{featuredAchievements.length}</div>
            <div className="text-gray-400">Featured Milestones</div>
          </div>
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-cyan-400 mb-2">5+</div>
            <div className="text-gray-400">Categories</div>
          </div>
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-purple-400 mb-2">2021-2025</div>
            <div className="text-gray-400">Journey Span</div>
          </div>
        </div>
      </div>
    </div>
  );
}