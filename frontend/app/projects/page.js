export const dynamic = 'force-dynamic';
import ProjectTabs from '../../components/ProjectTabs';

async function fetchProjects() {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
  try {
    const res = await fetch(`${base}/api/projects`, {
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('Failed to fetch');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

export default async function ProjectsPage() {
  const projects = await fetchProjects();
 
  if (!projects || projects.length === 0) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-white mb-8">Projects</h1>
            <div className="card p-8 text-center">
              <p className="text-gray-400 text-lg">No projects available at the moment.</p>
              <p className="text-gray-500 text-sm mt-2">Please check back later or contact me for more information.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">My Projects</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of my work across AI/ML, Web Development, IoT, and Mobile Applications
          </p>
        </div>
        <ProjectTabs items={projects} />
      </div>
    </div>
  );
}