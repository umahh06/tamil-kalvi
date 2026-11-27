import React, { useState, useEffect } from 'react';
import { Coins } from 'lucide-react';

export default function TokenCounter({ tokens = 0, className = '' }) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 600);
    return () => clearTimeout(t);
  }, [tokens]);

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 shadow-sm transition-transform duration-300 ${
        pulse ? 'scale-105 shadow-glow-gold' : ''
      } ${className}`}
    >
      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-white shadow-inner">
        <Coins size={14} className="text-amber-950" />
      </div>
      <span className="font-extrabold text-amber-900 dark:text-amber-300 text-sm tracking-wide">
        {tokens.toLocaleString()}
      </span>
      <span className="text-[11px] font-semibold text-amber-700/80 dark:text-amber-400 font-tamil hidden sm:inline">
        நாணயங்கள்
      </span>
    </div>
  );
}
