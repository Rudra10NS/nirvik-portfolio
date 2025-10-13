export const dynamic = 'force-dynamic';
import ProjectDetailsClient from './ProjectDetailsClient';

async function fetchProject(id) {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
  try {
    const res = await fetch(`${base}/api/projects/${id}`, { 
      cache: 'no-store' 
    });
    if (!res.ok) throw new Error('Failed to fetch project');
    return res.json();
  } catch (error) {
    console.error('Error fetching project:', error);
    return null;
  }
}

export default async function ProjectDetailPage({ params }) {
  const project = await fetchProject(params.id);
 
  if (!project) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Back Button for error state */}
          <button
            onClick={() => window.history.back()}
            className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
          >
            <svg 
              className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Projects
          </button>
          
          <div className="card p-8 text-center">
            <h1 className="text-2xl font-bold text-white mb-4">Project Not Found</h1>
            <p className="text-gray-400">The project you're looking for doesn't exist.</p>
            <a href="/projects" className="mt-4 inline-block px-6 py-2 bg-teal text-black rounded-lg hover:bg-teal/90 transition-colors">
              Back to Projects List
            </a>
          </div>
        </div>
      </div>
    );
  }
 
  return <ProjectDetailsClient project={project} />;
}