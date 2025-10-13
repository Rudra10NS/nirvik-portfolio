'use client';

import { useEffect, useState } from 'react';

export default function ModeToggle() {
  const [mode, setMode] = useState('Idle');

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
    fetch(`${base}/api/mode`).then((r) => r.json()).then((d) => setMode(d?.status || 'Idle')).catch(() => {});
  }, []);

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-gray-700">
      <span className="text-gray-400">Mode:</span>
      <span className="text-teal font-semibold">{mode}</span>
    </div>
  );
}


