'use client';

import { useEffect, useState } from 'react';

export default function ModeToggle() {
  const [mode, setMode] = useState('Idle');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMode = async () => {
      try {
        setLoading(true);
        const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
        const response = await fetch(`${base}/api/mode`);
        
        if (response.ok) {
          const data = await response.json();
          setMode(data?.status || 'Idle');
          setMessage(data?.message || '');
        } else {
          console.error('Failed to fetch mode');
          setMode('Idle');
        }
      } catch (error) {
        console.error('Error fetching mode:', error);
        setMode('Idle');
      } finally {
        setLoading(false);
      }
    };

    fetchMode();
    const interval = setInterval(fetchMode, 30000);
    return () => clearInterval(interval);
  }, []);

  const getModeColor = (mode) => {
    switch (mode) {
      case 'Open to Work': return 'text-green-400 bg-green-400/10';
      case 'Working': return 'text-blue-400 bg-blue-400/10';
      case 'Project': return 'text-purple-400 bg-purple-400/10';
      case 'Hibernation': return 'text-yellow-400 bg-yellow-400/10';
      case 'Learning': return 'text-orange-400 bg-orange-400/10';
      case 'Creative': return 'text-pink-400 bg-pink-400/10';
      case 'Available': return 'text-emerald-400 bg-emerald-400/10';
      case 'Busy': return 'text-red-400 bg-red-400/10';
      case 'Focus Mode': return 'text-indigo-400 bg-indigo-400/10';
      case 'Idle': return 'text-gray-400 bg-gray-400/10';
      default: return 'text-teal-400 bg-teal-400/10';
    }
  };

  const getModeIcon = (mode) => {
    switch (mode) {
      case 'Open to Work': return '💼';
      case 'Working': return '💻';
      case 'Project': return '🚀';
      case 'Hibernation': return '🐻';
      case 'Learning': return '📚';
      case 'Creative': return '🎨';
      case 'Available': return '✅';
      case 'Busy': return '🔴';
      case 'Focus Mode': return '🎯';
      case 'Idle': return '😴';
      default: return '⚡';
    }
  };

  if (loading) {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-700 bg-gray-800/50">
        <span className="text-gray-400 text-sm">Status:</span>
        <span className="text-gray-500 animate-pulse text-sm">Loading...</span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-700 ${getModeColor(mode)} transition-all duration-300`}>
      <span className="text-sm">{getModeIcon(mode)}</span>
      <span className="text-gray-400 text-sm">Mode:</span>
      <span className="font-semibold text-sm">{mode}</span>
      {message && <span className="text-xs opacity-75 ml-1">({message})</span>}
    </div>
  );
}