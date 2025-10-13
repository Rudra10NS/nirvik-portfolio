'use client';

import ClubCard from '../../components/ClubCard';

export default function ClubPage() {
  const clubs = [
    {
      id: 'buedf',
      title: 'BRAC University Entrepreneurship Development Forum',
      role: 'Leadership Team',
      period: 'Feb 2022 – Present',
      image: '/images/clubs/BUEDF_Logo.jpg',
      highlights: [
        'Treasurer overseeing budget & financial planning for university-wide events',
        'Former Director of Research & Publication managing department activities',
        'Cultivated relationships with sponsors and stakeholders',
        'Coordinated financial logistics and cross-departmental operations'
      ],
    },
    {
      id: 'rydo',
      title: 'Raninagar Youth Development Organization',
      role: 'Community Organizer',
      period: '2024 – Present',
      image: '/images/volunteering/RYDO_Logo.jpg',
      highlights: [
        'Organized community engagement events including health marathons',
        'Hosted quizzes, debates and cultural programs',
        'Coordinated logistics and team leadership activities',
        'Led public hosting and community development initiatives'
      ],
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="inline-block">
            <h1 className="text-5xl font-bold text-white mb-4">
              Leadership & Clubs
            </h1>
            <div className="h-2 w-64 mx-auto bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 rounded-full"></div>
          </div>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Active involvement in student organizations and community development initiatives, 
            demonstrating leadership, organizational skills, and commitment to social impact.
          </p>
        </div>

        {/* Clubs Grid */}
        <div className="space-y-6">
          {clubs.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-3xl font-bold text-teal-400 mb-2">2+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-3xl font-bold text-blue-400 mb-2">2</div>
            <div className="text-gray-300">Leadership Roles</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-3xl font-bold text-purple-400 mb-2">2</div>
            <div className="text-gray-300">Organizations</div>
          </div>
        </div>
      </div>
    </div>
  );
}