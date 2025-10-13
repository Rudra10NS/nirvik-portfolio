'use client';

import { useState } from 'react';
import Link from 'next/link';

const clubsData = {
  'buedf': {
    id: 'buedf',
    title: 'BRAC University Entrepreneurship Development Forum',
    role: 'Leadership Team',
    period: 'Feb 2022 – Present',
    image: '/images/clubs/BUEDF_Logo.jpg',
    description: 'Student-led organization fostering entrepreneurial mindset and skills among BRAC University students through events, workshops, and publications.',
    timeline: [
      {
        period: 'Jul 2024 – Feb 2025',
        role: 'Treasurer',
        responsibilities: [
          'Oversaw the organization\'s budget, financial planning, and fund allocation for university-wide events',
          'Cultivated and managed relationships with sponsors and stakeholders',
          'Coordinated financial logistics with vendors and led cross-departmental financial operations',
          'Played a key role in administrative decision-making to support the club\'s strategic objectives'
        ],
        icon: '💰'
      },
      {
        period: 'Feb 2022 – Jul 2024',
        role: 'Director of Research & Publication',
        responsibilities: [
          'Led and managed the department, overseeing all research and publication activities',
          'Spearheaded the production of the organization\'s magazine, coordinating content creation and design',
          'Directed a team to develop high-quality publications promoting entrepreneurship',
          'Managed editorial processes and publication timelines'
        ],
        icon: '📊'
      }
    ],
    tabs: {
      'Overview': {
        content: `BUEDF is BRAC University's premier entrepreneurship forum dedicated to nurturing innovation and business leadership among students. The organization provides a platform for students to develop entrepreneurial skills through practical experiences and networking opportunities.`
      },
      'Activities': {
        content: `• Organization of university-wide entrepreneurial events and workshops
• Publication of entrepreneurship-focused magazine and content
• Networking events with industry professionals and alumni
• Business plan competitions and pitch events
• Leadership development programs for members`
      },
      'Contributions': {
        content: `• Successfully managed financial operations during tenure as Treasurer
• Led the research and publication department for magazine production
• Built strong relationships with sponsors and university stakeholders
• Contributed to strategic planning and organizational development
• Mentored junior members in leadership and organizational skills`
      }
    },
    links: {
      facebook: 'https://www.facebook.com/BRACU.EDF',
      instagram: 'https://www.instagram.com/buedf.2003/'
    }
  },
  'rydo': {
    id: 'rydo',
    title: 'Raninagar Youth Development Organization',
    role: 'Community Organizer & Host',
    period: '2024 – Present',
    image: '/images/volunteering/RYDO_Logo.jpg',
    description: 'Community-based youth organization in Naogaon dedicated to social development, cultural preservation, and youth empowerment through various engagement programs.',
    timeline: [
      {
        period: '2024 – Present',
        role: 'Organizer & Host',
        responsibilities: [
          'Organized community engagement events including health marathons, quizzes, debates and cultural programs',
          'Coordinated logistics, team leadership, and public hosting activities',
          'Managed event planning and participant coordination',
          'Facilitated community collaboration and youth participation'
        ],
        icon: '🌟'
      }
    ],
    tabs: {
      'About': {
        content: `RYDO serves as a platform for youth development in the Raninagar region, focusing on creating positive social impact through educational, cultural, and health-oriented initiatives. The organization brings together young individuals to address community challenges.`
      },
      'Programs': {
        content: `• Community health awareness marathons and campaigns
• Educational quizzes and debate competitions
• Cultural programs and traditional events
• Youth development workshops and sessions
• Community engagement and social activities`
      },
      'Contributions': {
        content: `• Successfully organized multiple community engagement events
• Coordinated logistics and team management for programs
• Hosted public events including quizzes and cultural programs
• Contributed to youth mobilization in the community
• Supported organizational planning and event execution`
      }
    },
    links: {
      facebook: 'https://www.facebook.com/profile.php?id=61573640495985'
    }
  }
};

// Timeline Component
const Timeline = ({ timeline }) => {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 to-blue-500"></div>
      
      {timeline.map((item, index) => (
        <div key={index} className="relative flex gap-6 mb-8 last:mb-0">
          {/* Timeline dot */}
          <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {item.icon}
          </div>
          
          {/* Content */}
          <div className="flex-1 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-teal-500/50 transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">{item.role}</h3>
              <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm font-medium mt-2 sm:mt-0">
                {item.period}
              </span>
            </div>
            
            <ul className="space-y-3">
              {item.responsibilities.map((responsibility, respIndex) => (
                <li key={respIndex} className="flex items-start text-gray-300">
                  <span className="text-teal-400 mr-3 mt-1">•</span>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

// Formatted Content Component
const FormattedContent = ({ content }) => {
  const lines = content.split('\n');
  
  return (
    <div className="space-y-4">
      {lines.map((line, index) => {
        if (line.trim().startsWith('•')) {
          return (
            <div key={index} className="flex items-start">
              <span className="text-teal-400 mr-3 mt-1">•</span>
              <span className="text-gray-300 flex-1">{line.replace('•', '').trim()}</span>
            </div>
          );
        }
        return (
          <p key={index} className="text-gray-300 leading-relaxed">
            {line}
          </p>
        );
      })}
    </div>
  );
};

// Creative Header Component
const CreativeHeader = ({ club }) => {
  const getHeaderPattern = (clubId) => {
    if (clubId === 'buedf') {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-purple-500/10 to-pink-500/10">
          <div className="absolute top-4 right-4 text-6xl opacity-20">🚀</div>
          <div className="absolute bottom-4 left-4 text-4xl opacity-20">💡</div>
        </div>
      );
    } else {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-teal-500/10">
          <div className="absolute top-4 right-4 text-6xl opacity-20">🌱</div>
          <div className="absolute bottom-4 left-4 text-4xl opacity-20">🤝</div>
        </div>
      );
    }
  };

  return (
    <div className="relative rounded-2xl overflow-hidden mb-8 group">
      <div className="w-full h-80 bg-gradient-to-br from-gray-800 to-gray-900 relative">
        {getHeaderPattern(club.id)}
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-blue-500/20 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 z-30">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm font-medium backdrop-blur-sm">
              {club.role}
            </span>
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <span className="text-gray-300 font-medium">{club.period}</span>
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            {club.title}
          </h1>
          
          <p className="text-gray-300 text-lg max-w-3xl">
            {club.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default function ClubDetailPage({ params }) {
  const club = clubsData[params.id];
  const [activeTab, setActiveTab] = useState(
    club ? Object.keys(club.tabs)[0] : 'Overview'
  );

  if (!club) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Club not found</h1>
          <Link href="/clubs" className="text-teal-400 hover:text-teal-300">
            ← Back to Clubs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link 
          href="/clubs" 
          className="inline-flex items-center text-teal-400 hover:text-teal-300 mb-8 transition-colors group"
        >
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Clubs
        </Link>

        {/* Creative Header */}
        <CreativeHeader club={club} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Timeline */}
          <div className="lg:col-span-2 space-y-8">
            {/* Leadership Timeline */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <svg className="w-6 h-6 mr-3 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Leadership Journey
              </h2>
              <Timeline timeline={club.timeline} />
            </div>

            {/* Tabs Section */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2 p-1 bg-gray-800 rounded-xl mb-6">
                {Object.keys(club.tabs).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                      activeTab === tab 
                      ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/25' 
                      : 'text-gray-400 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="prose prose-invert max-w-none">
                <FormattedContent content={club.tabs[activeTab].content} />
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Organization Info */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Organization Details
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-400">Role</p>
                  <p className="text-white font-medium">{club.role}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Duration</p>
                  <p className="text-white font-medium">{club.period}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Focus Area</p>
                  <p className="text-teal-400 font-medium">
                    {club.id === 'buedf' ? 'Entrepreneurship & Leadership' : 'Community Development & Youth Empowerment'}
                  </p>
                </div>
              </div>
            </div>

            {/* Links */}
            {club.links && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
                <div className="space-y-3">
                  {Object.entries(club.links).map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center px-4 py-3 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-all duration-300 hover:transform hover:scale-105 capitalize"
                    >
                      <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                      </svg>
                      {platform} Page
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Gained */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Skills Developed</h3>
              <div className="flex flex-wrap gap-2">
                {club.id === 'buedf' ? (
                  <>
                    <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm">Financial Management</span>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Team Leadership</span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">Strategic Planning</span>
                    <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm">Sponsor Relations</span>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Event Management</span>
                  </>
                ) : (
                  <>
                    <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm">Community Engagement</span>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Event Coordination</span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">Public Speaking</span>
                    <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm">Logistics Management</span>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Team Leadership</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}