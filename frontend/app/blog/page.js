export const dynamic = 'force-dynamic';

async function fetchBlog() {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
  try {
    const res = await fetch(`${base}/api/blog`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch blogs');
    return res.json();
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
}

export default async function BlogPage() {
  const posts = await fetchBlog();

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6 bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
            My Digital Diary
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Thoughts, experiences, and random musings about technology, life, and everything in between. 
            Because someone might actually read this.
          </p>
        </div>

        {/* Blog Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post._id}
                className="group cursor-pointer"
              >
                <a href={`/blog/${post.slug}`}>
                  <div className="card p-0 overflow-hidden hover:transform hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-teal/10">
                    {/* Cover Image */}
                    {post.coverImage && (
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className="p-6">
                      {/* Meta Information */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-teal text-sm font-medium">
                          {new Date(post.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                        <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                        <span className="text-gray-400 text-sm">{post.readTime} min read</span>
                      </div>

                      {/* Title */}
                      <h2 className="text-xl font-bold text-white mb-3 group-hover:text-teal transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      
                      {/* Description */}
                      <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                        {post.description}
                      </p>

                      {/* Tags */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded-full border border-gray-600"
                            >
                              {tag}
                            </span>
                          ))}
                          {post.tags.length > 3 && (
                            <span className="px-2 py-1 text-gray-500 text-xs">
                              +{post.tags.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        ) : (
          /* Fun Empty State */
          <div className="max-w-2xl mx-auto">
            <div className="card p-12 text-center">
              {/* Animated Icon */}
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="w-20 h-20 bg-teal/20 rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-teal rounded-full flex items-center justify-center">
                    <span className="text-black text-xs font-bold">0</span>
                  </div>
                </div>
              </div>

              {/* Sarcastic Text */}
              <h2 className="text-2xl font-bold text-white mb-4">
                Nothing to see here... yet!
              </h2>
              
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Apparently, I've been too busy actually building things to write about building things. 
                The irony is not lost on me.
              </p>

              <div className="space-y-4 text-gray-500 text-sm">
                <div className="flex items-center justify-center gap-3">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Currently: Writing blog posts in my head</span>
                </div>
                
                <div className="flex items-center justify-center gap-3">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span>Status: Procrastinating like a professional</span>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Energy: Reserved for coding, not writing</span>
                </div>
              </div>

              {/* Fun CTA */}
              <div className="mt-8 p-4 bg-gray-800 rounded-lg border border-gray-700">
                <p className="text-gray-300 mb-3">In the meantime, you can:</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a 
                    href="/projects" 
                    className="px-4 py-2 bg-teal text-black rounded-lg hover:bg-teal/90 transition-colors text-sm font-medium"
                  >
                    Check out my projects
                  </a>
                  <a 
                    href="/chat" 
                    className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
                  >
                    Chat with me instead
                  </a>
                  <a 
                    href="https://github.com/Rudra10NS" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
                  >
                    Stalk my GitHub
                  </a>
                </div>
              </div>

              {/* Easter Egg */}
              <div className="mt-6 text-xs text-gray-600">
                <p>P.S. If you're reading this, I promise the blog posts are coming... eventually.</p>
                <p className="mt-1">Maybe after I finish this next project. Or the one after that. 😅</p>
              </div>
            </div>

            {/* Funny "Featured" Section */}
            <div className="mt-12">
              <h3 className="text-xl font-bold text-gray-400 text-center mb-8">Coming Soon (Probably)</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="card p-6 text-center opacity-60 hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-teal/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-white mb-2">How I Built Nothing</h4>
                  <p className="text-gray-400 text-sm">A detailed guide on procrastination techniques</p>
                </div>
                
                <div className="card p-6 text-center opacity-60 hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-teal/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-white mb-2">The Art of Debugging</h4>
                  <p className="text-gray-400 text-sm">Or: How I learned to stop worrying and love the console.log</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}