'use client';

import ResearchCard from '../../components/ResearchCard';

const researchData = [
  {
    id: 'hierarchical-transformer',
    title: 'Hierarchical Transformer-Based Semantic Segmentation of Intraoperative Anatomical Structures',
    category: 'Computer Vision & Deep Learning',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    abstract: 'Proposes a novel Hierarchical Transformer-Based Architecture for real-time semantic segmentation of 11 distinct intraoperative anatomical structures. The model achieved a Dice score of 0.9098 (mIoU 0.8654) on the Dresden Surgical Anatomy Dataset, demonstrating state-of-the-art accuracy and generalizability.',
    supervisor: 'Dr. Md. Golam Rabiul Alam (Supervisor) and Md. Saiful Islam (Co-Supervisor)',
    year: '2025',
    status: 'Completed (B.Sc. Thesis)',
    tags: ['Deep Learning', 'Computer Vision', 'Medical AI', 'Semantic Segmentation', 'Surgical Robotics', 'Transformers']
  }
];

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="inline-block">
              <h1 className="text-5xl font-bold text-white mb-4">
                Research Projects
              </h1>
              <div className="h-2 w-64 mx-auto bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 rounded-full mb-4"></div>
          </div>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Exploring cutting-edge research in computer vision, deep learning, and medical AI 
            with practical applications in healthcare and surgical technology.
          </p>
        </div>

        {/* Research Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchData.map((research) => (
            <ResearchCard key={research.id} research={research} />
          ))}
        </div>

        {/* Coming Soon */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center justify-center p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">More Research Coming Soon</h3>
              <p className="text-gray-400">Currently working on new projects in computer vision and AI</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}