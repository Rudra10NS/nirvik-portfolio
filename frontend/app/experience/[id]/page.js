const experienceData = {
  'ta-bracu': {
    id: 'ta-bracu',
    title: 'Undergraduate Teaching Assistant',
    subtitle: 'Department of Computer Science & Engineering, BRAC University',
    period: 'June 2024 - September 2025',
    description: 'As an Undergraduate Teaching Assistant, I facilitated learning and provided academic support across fundamental computer science courses, helping students build strong programming and analytical foundations.',
    courses: [
      {
        code: 'CSE330',
        name: 'Numerical Methods',
        period: 'Summer & Fall 2024'
      },
      {
        code: 'CSE111',
        name: 'Object-Oriented Programming',
        period: 'Spring & Summer 2025'
      }
    ],
    responsibilities: [
      'Conducted interactive tutorial sessions and provided one-on-one mentoring to students',
      'Developed supplementary learning materials and practice problems',
      'Graded assignments and exams with constructive feedback',
      'Supported faculty in maintaining course performance reports',
      'Assisted in clarifying complex programming and mathematical concepts'
    ],
    skills: [
      'Technical Communication',
      'Presentation Skills',
      'Leadership & Mentoring',
      'Pedagogical Methods',
      'Course Management'
    ],
  }
};

export default function ExperienceDetailPage({ params }) {
  const exp = experienceData[params.id];

  if (!exp) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16">
        <div className="w-24 h-24 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">Experience Not Found</h1>
        <p className="text-gray-400 text-lg">The experience you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10 px-4">
      <div className="text-center space-y-4 pt-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full">
          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
          <span className="text-blue-400 text-sm font-medium">Experience Details</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          {exp.title}
        </h1>
        <p className="text-xl text-gray-300 font-medium">{exp.subtitle}</p>
        <p className="text-lg text-blue-400 font-semibold">{exp.period}</p>
      </div>

      <div className="bg-gradient-to-r from-gray-800/50 to-gray-800/30 p-8 rounded-2xl border border-gray-700/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white">Role Overview</h2>
        </div>
        <p className="text-gray-200 text-lg leading-relaxed">{exp.description}</p>
      </div>

      {exp.courses && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white">Courses Supported</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {exp.courses.map((course, index) => (
              <div key={index} className="bg-gray-800/30 p-6 rounded-xl border border-gray-700/50 hover:border-purple-500/30 transition-colors group">
                <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                  {course.code}: {course.name}
                </h3>
                <p className="text-blue-400 text-sm mt-2 font-medium">{course.period}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {exp.responsibilities && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white">Key Responsibilities</h2>
          </div>
          <div className="grid gap-3">
            {exp.responsibilities.map((responsibility, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-800/20 rounded-xl border border-gray-700/30 hover:border-green-500/20 transition-colors">
                <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-200 leading-relaxed">{responsibility}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {exp.skills && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white">Skills Developed</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {exp.skills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 rounded-xl text-sm font-medium border border-blue-500/30 hover:scale-105 transition-transform duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}