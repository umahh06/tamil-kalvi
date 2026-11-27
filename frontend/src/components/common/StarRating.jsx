import React from 'react';
import { Star } from 'lucide-react';

export default function StarRating({
  stars = 0,
  maxStars = 3,
  size = 24,
  className = ''
}) {
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      {Array.from({ length: maxStars }).map((_, idx) => {
        const isFilled = idx < stars;
        return (
          <div
            key={idx}
            className={`transition-transform duration-300 ${isFilled ? 'scale-110' : 'scale-95 opacity-30'}`}
          >
            <Star
              size={size}
              className={isFilled ? 'text-amber-400 fill-amber-400 filter drop-shadow-[0_2px_6px_rgba(251,191,36,0.6)]' : 'text-slate-300 dark:text-slate-600'}
            />
          </div>
        );
      })}
    </div>
  );
}
