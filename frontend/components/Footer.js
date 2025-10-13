'use client';

import { useState } from 'react';

export default function Footer() {
  const [showCopied, setShowCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('nsrudra10@gmail.com');
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email: ', err);
    }
  };

  return (
    <footer className="border-t border-gray-700 bg-gray-900/50 py-8 relative">
      {/* Copied Notification */}
      {showCopied && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-teal-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-sm font-medium">Email copied to clipboard!</span>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Nirvik Shaha Rudra
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {/* Email Copy Button */}
            <button
              onClick={copyEmail}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800/40 hover:bg-gray-700/60 border border-gray-600 hover:border-red-400 transition-all duration-300 text-gray-300 hover:text-white group"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium">Email</span>
            </button>

            {/* GitHub */}
            <a 
              href="https://github.com/Rudra10NS" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800/40 hover:bg-gray-700/60 border border-gray-600 hover:border-gray-300 transition-all duration-300 text-gray-300 hover:text-white group"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span className="text-sm font-medium">GitHub</span>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/nsrudra/" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800/40 hover:bg-gray-700/60 border border-gray-600 hover:border-blue-400 transition-all duration-300 text-gray-300 hover:text-white group"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span className="text-sm font-medium">LinkedIn</span>
            </a>

            {/* YouTube */}
            <a 
              href="https://www.youtube.com/@NirvikShahaRudra" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800/40 hover:bg-gray-700/60 border border-gray-600 hover:border-red-400 transition-all duration-300 text-gray-300 hover:text-white group"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
              </svg>
              <span className="text-sm font-medium">YouTube</span>
            </a>

            {/* Facebook */}
            <a 
              href="https://www.facebook.com/nirvikshaha.rudra" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800/40 hover:bg-gray-700/60 border border-gray-600 hover:border-blue-500 transition-all duration-300 text-gray-300 hover:text-white group"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
              <span className="text-sm font-medium">Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}