async function fetchMode() {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
  try {
    const res = await fetch(`${base}/api/mode`, { 
      cache: 'no-store'
    });
    
    if (!res.ok) {
      console.log('API response not OK:', res.status);
      throw new Error('Failed to fetch mode');
    }
    
    const data = await res.json();
    console.log('Fetched mode data:', data); // Debug log
    return data;
    
  } catch (error) {
    console.log('Error fetching mode:', error);
    // Return Idle instead of Available
    return { status: 'Idle', message: '' };
  }
}

export default async function HomePage() {
  const mode = await fetchMode();

  return (
    <div className="space-y-16">
      {/* === HERO SECTION === */}
      <section className="flex flex-col lg:flex-row items-center gap-12 mt-8">
        {/* Image with elegant frame */}
        <div className="w-full lg:w-2/5 relative">
          <div className="relative group">
            <img
              src="/images/mypics/nirvik trio 1.jpg"
              alt="Nirvik Shaha"
              className="w-full rounded-2xl shadow-lg object-cover border border-gray-600 group-hover:border-teal-400 transition-all duration-500 transform group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-400/5 to-blue-500/5 group-hover:from-teal-400/10 group-hover:to-blue-500/10 transition-all duration-500"></div>
            {/* Animated glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-400/0 via-teal-400/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>
        </div>

        {/* Content */}
        <div className="w-full lg:w-3/5 space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Nirvik Shaha Rudra
            </h1>
            
            <div className="flex items-center gap-3 pt-2">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse shadow-lg shadow-teal-400/25"></div>
              <p className="text-lg text-gray-300 font-medium">
                Computer Science & Engineering Graduate
              </p>
            </div>
          </div>

          <p className="text-xl text-gray-300 leading-relaxed">
            Passionate about building intelligent systems and exploring AI for real-world impact. 
            I blend technical expertise with creative problem-solving to design meaningful user experiences.
          </p>

        {/* Status Badge with Dynamic Colors */}
        <div className={`inline-flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-sm hover:bg-gray-800/40 transition-all duration-300 group ${
          mode?.status === 'Open to Work' ? 'bg-green-500/10 border-green-500/30' :
          mode?.status === 'Working' ? 'bg-blue-500/10 border-blue-500/30' :
          mode?.status === 'Project' ? 'bg-purple-500/10 border-purple-500/30' :
          mode?.status === 'Hibernation' ? 'bg-yellow-500/10 border-yellow-500/30' :
          mode?.status === 'Learning' ? 'bg-orange-500/10 border-orange-500/30' :
          mode?.status === 'Creative' ? 'bg-pink-500/10 border-pink-500/30' :
          mode?.status === 'Available' ? 'bg-emerald-500/10 border-emerald-500/30' :
          mode?.status === 'Busy' ? 'bg-red-500/10 border-red-500/30' :
          mode?.status === 'Focus Mode' ? 'bg-indigo-500/10 border-indigo-500/30' :
          'bg-gray-500/10 border-gray-500/30'
        }`}>
          <div className={`w-3 h-3 rounded-full animate-pulse shadow-lg ${
            mode?.status === 'Open to Work' ? 'bg-green-400 shadow-green-400/25' :
            mode?.status === 'Working' ? 'bg-blue-400 shadow-blue-400/25' :
            mode?.status === 'Project' ? 'bg-purple-400 shadow-purple-400/25' :
            mode?.status === 'Hibernation' ? 'bg-yellow-400 shadow-yellow-400/25' :
            mode?.status === 'Learning' ? 'bg-orange-400 shadow-orange-400/25' :
            mode?.status === 'Creative' ? 'bg-pink-400 shadow-pink-400/25' :
            mode?.status === 'Available' ? 'bg-emerald-400 shadow-emerald-400/25' :
            mode?.status === 'Busy' ? 'bg-red-400 shadow-red-400/25' :
            mode?.status === 'Focus Mode' ? 'bg-indigo-400 shadow-indigo-400/25' :
            'bg-gray-400 shadow-gray-400/25'
          }`}></div>
          <span className="text-gray-300 group-hover:text-gray-200 transition-colors">
            Status: <span className={`font-semibold ${
              mode?.status === 'Open to Work' ? 'text-green-400' :
              mode?.status === 'Working' ? 'text-blue-400' :
              mode?.status === 'Project' ? 'text-purple-400' :
              mode?.status === 'Hibernation' ? 'text-yellow-400' :
              mode?.status === 'Learning' ? 'text-orange-400' :
              mode?.status === 'Creative' ? 'text-pink-400' :
              mode?.status === 'Available' ? 'text-emerald-400' :
              mode?.status === 'Busy' ? 'text-red-400' :
              mode?.status === 'Focus Mode' ? 'text-indigo-400' :
              'text-teal-400'
            }`}>
              {mode?.status || 'Idle'}
            </span>
            {mode?.message && (
              <span className="text-sm text-gray-400 ml-2">• {mode.message}</span>
            )}
          </span>
        </div>

          {/* === RESTRUCTURED NAVIGATION BUTTONS === */}
          <div className="pt-6 space-y-4">
            {/* First Row - Primary Actions */}
            <div className="flex flex-wrap gap-3">
              {[
                { href: '/education', label: 'Education' },
                { href: '/projects', label: 'Projects' },
                { href: '/research', label: 'Research' },
                { href: '/clubs', label: 'Clubs' }
              ].map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group px-5 py-3 rounded-xl font-semibold bg-gray-800/60 text-gray-200 hover:bg-gray-700 hover:text-white border border-gray-600 hover:border-teal-400/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-teal-400/10 backdrop-blur-sm"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <span className="relative z-10">{item.label}</span>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400/0 via-teal-400/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </a>
              ))}
            </div>

            {/* Second Row - Secondary Actions */}
            <div className="flex flex-wrap gap-3">
              {[
                { href: '/experience', label: 'Experience' },
                { href: '/volunteering', label: 'Volunteering' },
                { href: '/achievements', label: 'Achievements' }
              ].map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group px-5 py-3 rounded-xl font-semibold bg-gray-800/50 text-gray-200 hover:bg-gray-700 hover:text-white border border-gray-600 hover:border-teal-400/40 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-teal-400/5 backdrop-blur-sm"
                  style={{ animationDelay: `${index * 100 + 400}ms` }}
                >
                  <span className="relative z-10">{item.label}</span>
                </a>
              ))}
            </div>

            {/* Third Row - Tertiary Actions */}
            <div className="flex flex-wrap gap-3">
              {[
                { href: '/blog', label: 'Blog' },
                { href: '/contact', label: 'Contact' },
                { href: '/chat', label: 'Chat' }
              ].map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group px-5 py-2.5 rounded-lg font-medium bg-gray-800/40 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-600 hover:border-teal-400/30 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                  style={{ animationDelay: `${index * 100 + 800}ms` }}
                >
                  <span className="relative z-10">{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* === ABOUT MOBORTHOK === */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full backdrop-blur-sm hover:bg-blue-500/15 transition-all duration-300">
          <span className="text-sm text-blue-400 font-semibold">Digital Persona</span>
        </div>
        <h2 className="text-4xl font-bold text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Moborthok</h2>
        <p className="text-xl text-gray-400 italic leading-relaxed hover:text-gray-300 transition-colors duration-300">
          "A dreamer wandering through the infinite scroll — finding meaning in memes, code, and caffeine."
        </p>
      </section>

      {/* === TECHNICAL OVERVIEW === */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-bold text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Technical Expertise</h2>
          <p className="text-gray-400 hover:text-gray-300 transition-colors duration-300">Technologies and tools I work with</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            {
              category: "Programming & AI",
              skills: "Python, Java, C/C++, PyTorch, OpenCV, Deep Learning, Computer Vision",
              icon: "🤖",
              gradient: "from-purple-500/10 to-pink-500/10"
            },
            {
              category: "Web & App Development", 
              skills: "Spring Boot, MERN Stack, PHP, Flutter, MongoDB, MySQL",
              icon: "🌐",
              gradient: "from-blue-500/10 to-cyan-500/10"
            },
            {
              category: "Hardware & IoT",
              skills: "Arduino, Raspberry Pi, IoT Systems, Robotics",
              icon: "🔧",
              gradient: "from-orange-500/10 to-red-500/10"
            },
            {
              category: "Tools & Platforms",
              skills: "Git, Linux, VS Code, Canva, LaTeX",
              icon: "🛠️",
              gradient: "from-green-500/10 to-emerald-500/10"
            }
          ].map((section, index) => (
            <div 
              key={index}
              className="group p-6 bg-gray-800/20 rounded-2xl border border-gray-600 hover:border-teal-400/50 transition-all duration-500 hover:bg-gray-800/30 backdrop-blur-sm hover:transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300">{section.icon}</span>
                <h3 className="text-xl font-semibold text-white group-hover:text-teal-400 transition-colors duration-300">{section.category}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">{section.skills}</p>
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${section.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}></div>
            </div>
          ))}
        </div>
      </section>

      {/* === CORE COMPETENCIES === */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-bold text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Core Strengths</h2>
          <p className="text-gray-400 hover:text-gray-300 transition-colors duration-300">Beyond technical skills</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { skill: 'Leadership & Team Coordination', emoji: '👨‍💼', color: 'from-blue-500/10 to-cyan-500/10' },
            { skill: 'Event & Financial Management', emoji: '📊', color: 'from-green-500/10 to-emerald-500/10' },
            { skill: 'Strategic Communication', emoji: '💬', color: 'from-purple-500/10 to-pink-500/10' },
            { skill: 'Problem Solving & Decision-Making', emoji: '🎯', color: 'from-orange-500/10 to-red-500/10' },
            { skill: 'Professional Adaptability', emoji: '🔄', color: 'from-teal-500/10 to-blue-500/10' },
            { skill: 'Collaborative Mindset', emoji: '🤝', color: 'from-indigo-500/10 to-purple-500/10' }
          ].map((item, index) => (
            <div
              key={index}
              className="group p-5 bg-gray-800/20 border border-gray-600 rounded-xl text-center hover:border-teal-400/50 hover:bg-gray-800/30 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm relative overflow-hidden"
            >
              <div className="text-2xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {item.emoji}
              </div>
              <h3 className="text-gray-200 font-medium leading-tight group-hover:text-white transition-colors duration-300">
                {item.skill}
              </h3>
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}></div>
            </div>
          ))}
        </div>
      </section>

      {/* === CALL TO ACTION === */}
      <section className="text-center py-12 bg-gray-800/20 rounded-3xl border border-gray-600 backdrop-blur-sm hover:bg-gray-800/30 transition-all duration-500">
        <h2 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Let's Build Something Amazing</h2>
        <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto hover:text-gray-300 transition-colors duration-300">
          Ready to collaborate on innovative projects or discuss technology opportunities.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/contact"
            className="group px-8 py-3.5 rounded-xl font-semibold bg-teal-500 text-white hover:bg-teal-400 border border-teal-500 hover:border-teal-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/25 relative overflow-hidden"
          >
            <span className="relative z-10">Get In Touch</span>
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          <a
            href="/projects"
            className="px-8 py-3.5 rounded-xl font-semibold bg-gray-700 text-gray-200 hover:bg-gray-600 hover:text-white border border-gray-600 hover:border-gray-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            View My Work
          </a>
        </div>
      </section>
    </div>
  );
}