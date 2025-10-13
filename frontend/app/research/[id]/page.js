'use client';

import { useState } from 'react';
import Link from 'next/link';

const researchData = {
  'hierarchical-transformer': {
    id: 'hierarchical-transformer',
    title: 'Hierarchical Transformer-Based Semantic Segmentation of Intraoperative Anatomical Structures',
    category: 'Computer Vision & Deep Learning',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    coverImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    abstract: 'Proposes a novel Hierarchical Transformer-Based Architecture for real-time semantic segmentation of 11 distinct intraoperative anatomical structures. The model achieved a Dice score of 0.9098 (mIoU 0.8654) on the Dresden Surgical Anatomy Dataset, demonstrating state-of-the-art accuracy and generalizability.',
    supervisor: 'Dr. Md. Golam Rabiul Alam (Supervisor) and Md. Saiful Islam (Co-Supervisor)',
    institution: 'BRAC University',
    year: '2025',
    status: 'Completed (B.Sc. Thesis)',
    tabs: {
      'Overview': {
        content: `This research addresses the critical challenge of limited real-time organ recognition in robotic and minimally invasive surgery. We introduce a novel hierarchical transformer architecture to accurately identify and delineate 11 distinct abdominal organs. The goal is to improve surgical situational awareness and support the development of semi-automated procedures, tackling issues like large-organ bias and complex intraoperative lighting conditions.`
      },
      'Methodology': {
        content: `Technical Approach:

• Architecture Design: Built upon a DINOv2 (ViT-L/14) backbone, integrated with a custom multi-scale cross-attention decoder (inspired by Mask2Former). This hierarchical design captures both fine boundary detail and global anatomical consistency.

• Dataset: Trained and evaluated on the challenging Dresden Surgical Anatomy Dataset.

• Loss Function: Utilized a hybrid loss function combining class-weighted cross-entropy with Dice loss to enhance segmentation performance for structurally complex and low-pixel structures.`
      },
      'Results': {
        content: `Key Findings & Impact:

• Performance Metrics: Achieved a mean Dice score of 0.9098 and a mean mIoU of 0.8654 across all 11 classes on the Dresden Surgical Anatomy Dataset.

• Comparative Achievement: Significantly outperformed existing benchmarks, especially in structurally complex organs. For example, the Dice score for the Colon improved from 0.450 to 0.881 (+95.8% relative gain).

• Technical Achievements: The model successfully segments 11 structures, including difficult regions like the inferior mesenteric artery, intestinal veins, and pancreas, demonstrating high generalizability and real-time processing capability.`
      },
      'Publications': {
        content: `Research Output: The work is a B.Sc. thesis from Brac University (2025). We plan to submit a version of this research to a top-tier computer vision or medical imaging conference.`
      }
    },
    paperUrl: 'https://surl.li/avjuts'
  }
};

// Helper component for formatted content
const FormattedContent = ({ content }) => {
  const lines = content.split('\n');
  
  return (
    <div className="space-y-4">
      {lines.map((line, index) => {
        // Check if line starts with bullet point
        if (line.trim().startsWith('•')) {
          return (
            <div key={index} className="flex items-start">
              <span className="text-teal-400 mr-3 mt-1">•</span>
              <span className="text-gray-300 flex-1">
                {formatBoldText(line.replace('•', '').trim())}
              </span>
            </div>
          );
        }
        
        // Check if line has bold text patterns
        if (line.includes(':')) {
          const parts = line.split(':');
          if (parts.length === 2) {
            return (
              <div key={index} className="flex flex-col sm:flex-row sm:items-start">
                <span className="font-semibold text-teal-300 sm:w-1/3 mb-1 sm:mb-0">
                  {parts[0].trim()}:
                </span>
                <span className="text-gray-300 sm:w-2/3">
                  {formatBoldText(parts[1].trim())}
                </span>
              </div>
            );
          }
        }
        
        // Regular paragraph
        return (
          <p key={index} className="text-gray-300 leading-relaxed">
            {formatBoldText(line)}
          </p>
        );
      })}
    </div>
  );
};

// Helper function to format bold text
const formatBoldText = (text) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="text-white font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
};

export default function ResearchDetailPage({ params }) {
  const research = researchData[params.id];
  const [activeTab, setActiveTab] = useState('Overview');

  if (!research) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Research not found</h1>
          <Link href="/research" className="text-teal-400 hover:text-teal-300">
            ← Back to Research
          </Link>
        </div>
      </div>
    );
  }

  const openPaper = () => {
    window.open(research.paperUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link 
          href="/research" 
          className="inline-flex items-center text-teal-400 hover:text-teal-300 mb-8 transition-colors group"
        >
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Research
        </Link>

        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden mb-8 group">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-blue-500/20 z-10"></div>
          <img 
            src={research.image} 
            alt={research.title} 
            className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-8 z-30">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm font-medium backdrop-blur-sm">
                {research.category}
              </span>
              <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
              <span className="text-gray-300 font-medium">{research.year}</span>
              <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
              <span className="text-green-400 font-medium">{research.status}</span>
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
              {research.title}
            </h1>
            
            <div className="flex items-center text-gray-300">
              <svg className="w-5 h-5 mr-2 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Supervised by {research.supervisor}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 p-1 bg-gray-800 rounded-xl">
              {Object.keys(research.tabs).map((tab) => (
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
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="prose prose-invert max-w-none">
                <FormattedContent content={research.tabs[activeTab].content} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Paper Link Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Research Paper
              </h3>
              <button
                onClick={openPaper}
                className="w-full px-4 py-3 bg-teal-500 hover:bg-teal-400 text-white rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center justify-center group"
              >
                View Paper
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </button>
            </div>

            {/* Project Info */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Project Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-400">Institution</p>
                  <p className="text-white font-medium">{research.institution}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Year</p>
                  <p className="text-white font-medium">{research.year}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Status</p>
                  <p className="text-green-400 font-medium">{research.status}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}