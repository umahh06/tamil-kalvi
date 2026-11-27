import React from 'react';
import { Check, Lock, Play } from 'lucide-react';

export default function LetterGrid({
  letters = [],
  activeLetterId,
  onSelectLetter,
  isLetterUnlocked,
  isLetterCompleted
}) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-2 sm:gap-2.5 max-h-[380px] overflow-y-auto p-2 scrollbar-thin">
      {letters.map((l) => {
        const unlocked = isLetterUnlocked(l.id);
        const completed = isLetterCompleted(l.id);
        const isActive = activeLetterId === l.id;

        let tileStyle = "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 opacity-60 cursor-not-allowed";

        if (completed) {
          tileStyle = "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-300 hover:scale-105 shadow-sm";
        } else if (isActive) {
          tileStyle = "bg-letters text-white border-letters ring-4 ring-purple-200 dark:ring-purple-900 shadow-md scale-105";
        } else if (unlocked) {
          tileStyle = "bg-white dark:bg-slate-700/80 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white hover:border-letters hover:scale-105 shadow-sm";
        }

        return (
          <button
            key={l.id}
            type="button"
            onClick={() => unlocked && onSelectLetter(l)}
            disabled={!unlocked}
            className={`h-14 sm:h-16 rounded-2xl border flex flex-col items-center justify-center p-1 transition-all select-none relative ${tileStyle}`}
            title={`${l.letter} (${l.transliteration}) - ${completed ? 'Completed' : unlocked ? 'Ready to practice' : 'Locked'}`}
          >
            <span className="font-tamil text-xl sm:text-2xl font-bold leading-none">
              {l.letter}
            </span>
            <span className="text-[10px] opacity-75 font-mono leading-none mt-1">
              {l.transliteration}
            </span>

            {/* Corner state indicator */}
            {completed && (
              <span className="absolute top-1 right-1 text-emerald-600">
                <Check size={12} className="stroke-[3]" />
              </span>
            )}
            {!unlocked && (
              <span className="absolute top-1 right-1 text-slate-400">
                <Lock size={10} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
