'use client';

export default function VolunteeringPage() {
  const volunteeringItems = [
    {
      title: 'Program Committee Volunteer',
      organization: '16th Convocation of BRAC University',
      period: '2025',
      image: '/images/logo/bracu_logo.png',
      details: [
        'Organized and hosted convocation activities',
        'Coordinated with faculty, staff, and volunteers',
        'Supported program committee in event execution'
      ],
      type: 'University Event',
      logoBackground: 'bg-white' // Special background for BRACU logo
    },
    {
      title: 'Head of Content Creation & Publication',
      organization: 'BRAC University Entrepreneur\'s Fest 3.0',
      period: 'Mar 2024',
      image: '/images/clubs/BUEDF_Logo.jpg',
      details: [
        'Led content creation and publication efforts',
        'Managed publication design and content coordination',
        'Oversaw promotional materials for the fest'
      ],
      type: 'Leadership Role',
      eventLink: 'https://www.facebook.com/events/1514448949133002/'
    },
    {
      title: 'Head of Content Creation & Publication',
      organization: 'EID Bazaar Presented by BUEDF',
      period: 'Jun 2024',
      image: '/images/volunteering/eidbazar.jpg',
      details: [
        'Directed content creation for EID Bazaar event',
        'Managed publication and promotional materials',
        'Coordinated with team for event content strategy'
      ],
      type: 'Leadership Role',
      eventLink: 'https://www.facebook.com/events/3656556651326896/'
    },
    {
      title: 'Panel Member',
      organization: 'Winter Fest by BUEDF',
      period: 'Dec 2024',
      image: '/images/volunteering/winterfest.jpg',
      details: [
        'Served as panel member for winter festival',
        'Participated in event planning and execution',
        'Contributed to festival activities and programs'
      ],
      type: 'Event Participation',
      eventLink: 'https://www.facebook.com/events/1288467858974659/'
    },
    {
      title: 'Membership Campaign Volunteer',
      organization: 'IEEE BRACU Student Branch',
      period: '2023',
      image: '/images/logo/ieeeb.png',
      details: [
        'Volunteered in IEEE membership campaign',
        'Promoted student membership and engagement',
        'Supported branch activities and initiatives'
      ],
      type: 'Student Organization',
      organizationLink: 'https://web.facebook.com/ieeebracusb'
    },
    {
      title: 'Community Organizer & Host',
      organization: 'Raninagar Youth Development Organization (RYDO)',
      period: '2024 – Present',
      image: '/images/volunteering/RYDO_Logo.jpg',
      details: [
        'Organized community engagement events including health marathons',
        'Hosted quizzes, debates and cultural programs',
        'Coordinated logistics and team leadership activities'
      ],
      type: 'Community Service'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="inline-block">
            <h1 className="text-5xl font-bold text-white mb-4">
              Volunteering
            </h1>
            <div className="h-2 w-64 mx-auto bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 rounded-full"></div>
          </div>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Active participation in university events, community initiatives, and student organizations, 
            demonstrating commitment to leadership and social impact.
          </p>
        </div>

        {/* Volunteering Timeline */}
        <div className="space-y-8">
          {volunteeringItems.map((item, index) => (
            <div key={index} className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-teal-500/50 transition-all duration-500 p-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Logo/Image */}
                <div className="flex-shrink-0">
                  <div className={`w-20 h-20 flex justify-center items-center rounded-2xl p-3 group-hover:scale-110 transition-transform duration-300 ${
                    item.logoBackground 
                      ? item.logoBackground + ' border border-gray-300' 
                      : 'bg-gradient-to-br from-teal-500/20 to-blue-500/20'
                  }`}>
                    <img 
                      src={item.image} 
                      alt={item.organization}
                      className="w-full h-full object-contain filter group-hover:brightness-110 transition-all"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-300 font-medium mt-1">{item.organization}</p>
                    </div>
                    <div className="flex items-center gap-3 mt-2 sm:mt-0">
                      <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm font-medium">
                        {item.type}
                      </span>
                      <span className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm font-medium">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <ul className="space-y-2 mb-4">
                    {item.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start text-gray-300 text-sm">
                        <span className="text-teal-400 mr-3 mt-1">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Links */}
                  <div className="flex gap-3">
                    {item.eventLink && (
                      <a
                        href={item.eventLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm hover:bg-blue-500/30 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6m4-3h6v6m-11 5L21 3"/>
                        </svg>
                        Event Page
                      </a>
                    )}
                    {item.organizationLink && (
                      <a
                        href={item.organizationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm hover:bg-purple-500/30 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                        </svg>
                        Organization
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-2xl font-bold text-teal-400 mb-2">{volunteeringItems.length}</div>
            <div className="text-gray-300 text-sm">Volunteering Roles</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-2xl font-bold text-blue-400 mb-2">3</div>
            <div className="text-gray-300 text-sm">Leadership Roles</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-2xl font-bold text-purple-400 mb-2">4+</div>
            <div className="text-gray-300 text-sm">Events Organized</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-700">
            <div className="text-2xl font-bold text-green-400 mb-2">3</div>
            <div className="text-gray-300 text-sm">Organizations</div>
          </div>
        </div>
      </div>
    </div>
  );
}