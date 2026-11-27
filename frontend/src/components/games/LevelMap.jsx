import React from 'react';
import { Lock, Play, Check, Star } from 'lucide-react';
import StarRating from '../common/StarRating';

export default function LevelMap({
  levels = [],
  gameId,
  isLevelUnlocked,
  getLevelStars,
  onSelectLevel,
  themeColor = '#15803D'
}) {
  return (
    <div className="py-8 max-w-xl mx-auto">
      <div className="relative">
        
        {/* Connecting Pathway Line */}
        <div className="absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-1.5 bg-slate-200 dark:bg-slate-700 -z-0 rounded-full" />

        {/* Level Nodes */}
        <div className="space-y-12 relative z-10">
          {levels.map((lvl, index) => {
            const unlocked = isLevelUnlocked(gameId, lvl.level);
            const stars = getLevelStars(gameId, lvl.level);
            const isCompleted = stars >= 1;
            const isCurrent = unlocked && !isCompleted;

            return (
              <div
                key={lvl.level}
                className={`flex items-center gap-6 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Level Circle Button */}
                <div className="flex-1 flex justify-center">
                  <button
                    onClick={() => unlocked && onSelectLevel(lvl.level)}
                    disabled={!unlocked}
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl flex flex-col items-center justify-center transition-all duration-300 transform select-none shadow-elevated ${
                      isCompleted
                        ? 'bg-emerald-600 text-white hover:scale-105 hover:bg-emerald-700'
                        : isCurrent
                        ? 'bg-brand-gold text-slate-950 font-black scale-110 shadow-glow-gold hover:scale-115 animate-pulse'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed shadow-none'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <Check size={28} className="stroke-[3]" />
                        <div className="mt-1">
                          <StarRating stars={stars} size={14} />
                        </div>
                      </>
                    ) : isCurrent ? (
                      <>
                        <Play size={28} className="fill-slate-950" />
                        <span className="text-xs font-black uppercase mt-1">Play</span>
                      </>
                    ) : (
                      <Lock size={26} />
                    )}
                  </button>
                </div>

                {/* Level Details Card */}
                <div
                  className={`flex-1 p-4 rounded-2xl border transition-all ${
                    unlocked
                      ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-soft'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-dashed border-slate-200 dark:border-slate-700 opacity-60'
                  }`}
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                    Level {lvl.level}
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {lvl.title}
                  </h4>
                  {unlocked && (
                    <div className="mt-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-tamil">
                      {isCompleted ? `முடிந்தது (${stars} ⭐)` : 'விளையாடுங்கள் ▶'}
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
