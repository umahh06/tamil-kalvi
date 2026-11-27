import React, { useState } from 'react';
import Card from '../common/Card';
import { speakTamil } from '../../utils/speechEngine';
import { useSoundSettings } from '../../context/SoundContext';

export default function MissingLetterEngine({
  question,
  onComplete
}) {
  const { playSuccess, playTryAgain } = useSoundSettings();
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  if (!question) return null;

  const handleTileClick = (letter) => {
    if (isAnswered) return;
    setSelectedLetter(letter);
    const correct = letter === question.missingLetter;
    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      playSuccess();
      speakTamil(question.fullWord);
      setTimeout(() => {
        onComplete(10, 10);
      }, 1200);
    } else {
      playTryAgain();
      setTimeout(() => {
        setIsAnswered(false);
        setSelectedLetter(null);
      }, 1200);
    }
  };

  // Replace blank with selected or underscore
  const displayWord = question.wordWithBlank.replace('_', selectedLetter || '___');

  return (
    <Card className="p-8 sm:p-12 max-w-xl mx-auto text-center">
      
      <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 inline-block px-3 py-1 rounded-full mb-4">
        Complete the Word (விடுபட்ட எழுத்து)
      </div>

      {/* Large Word Display with Blank */}
      <div className="text-3xl sm:text-5xl font-black font-tamil tracking-wider text-slate-900 dark:text-white py-6 px-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-200 dark:border-slate-600 mb-4 select-none">
        {displayWord}
      </div>

      <p className="text-sm sm:text-base font-semibold text-slate-600 dark:text-slate-300 mb-8">
        {question.meaning}
      </p>

      {/* Selectable Letter Tiles */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {question.options.map((letter, idx) => {
          const isSelected = selectedLetter === letter;
          let tileStyle = "bg-white hover:bg-slate-50 dark:bg-slate-700 dark:hover:bg-slate-600 border-slate-200 dark:border-slate-600 text-slate-800 dark:text-white";

          if (isAnswered && isSelected) {
            tileStyle = isCorrect
              ? "bg-emerald-500 border-emerald-600 text-white shadow-glow-gold scale-110"
              : "bg-rose-500 border-rose-600 text-white";
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isAnswered}
              onClick={() => handleTileClick(letter)}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 font-tamil text-2xl sm:text-3xl font-extrabold flex items-center justify-center shadow-soft transition-all duration-200 hover:scale-105 active:scale-95 ${tileStyle}`}
            >
              {letter}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
