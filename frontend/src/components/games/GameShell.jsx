import React from 'react';
import { ArrowLeft, Volume2, HelpCircle, Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import TokenCounter from '../common/TokenCounter';
import { speakTamil } from '../../utils/speechEngine';
import { useSoundSettings } from '../../context/SoundContext';

export default function GameShell({
  title,
  titleTa,
  sectionId,
  level = 1,
  currentQuestionIndex = 0,
  totalQuestions = 1,
  score = 0,
  hintsRemaining = 3,
  onUseHint,
  audioTextToSpeak = '',
  feedback = null, // { type: 'success' | 'error', text: '', textTa: '' }
  children
}) {
  const { soundEnabled } = useSoundSettings();

  const handleSpeak = () => {
    if (audioTextToSpeak) {
      speakTamil(audioTextToSpeak);
    }
  };

  const getSectionTheme = (sec) => {
    switch (sec) {
      case 'marutham': return { bg: 'border-marutham/30', text: 'text-marutham', bar: 'bg-marutham' };
      case 'neithal': return { bg: 'border-neithal/30', text: 'text-neithal', bar: 'bg-neithal' };
      case 'paalai': return { bg: 'border-paalai/30', text: 'text-paalai', bar: 'bg-paalai' };
      default: return { bg: 'border-brand-navy/30', text: 'text-brand-navy', bar: 'bg-brand-navy' };
    }
  };

  const theme = getSectionTheme(sectionId);
  const progressPercent = totalQuestions > 0 ? Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100) : 0;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6">
      
      {/* Top Bar Controls */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 sm:p-6 shadow-soft border border-slate-100 dark:border-slate-700/60 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          {/* Back button and title */}
          <div className="flex items-center gap-3">
            <Link
              to={`/section/${sectionId}`}
              className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors"
              title="Back to Levels"
            >
              <ArrowLeft size={20} />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  Level {level}
                </span>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {title}
                </h2>
              </div>
              <p className="text-xs text-slate-500 font-tamil">{titleTa}</p>
            </div>
          </div>

          {/* Stats & Tools */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Pronunciation Speaker button */}
            {audioTextToSpeak && (
              <button
                onClick={handleSpeak}
                className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 hover:scale-105 transition-all shadow-sm"
                title="Listen to Tamil pronunciation"
              >
                <Volume2 size={20} />
              </button>
            )}

            {/* Hint Button */}
            {onUseHint && (
              <button
                onClick={onUseHint}
                className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold hover:scale-105 transition-all shadow-sm"
                title="Get a helpful clue"
              >
                <HelpCircle size={16} />
                <span>உதவி (Hint)</span>
              </button>
            )}

            {/* Score */}
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              <Sparkles size={16} />
              <span>Score: {score}</span>
            </div>
          </div>
        </div>

        {/* Question Progress Bar */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
            <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ease-out ${theme.bar}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Game Card Content */}
      <div className="min-h-[380px] flex flex-col justify-center">
        {children}
      </div>

      {/* Dynamic Instant Feedback Banner */}
      {feedback && (
        <div
          className={`mt-6 p-4 rounded-2xl flex items-center justify-between border shadow-soft animate-fade-in ${
            feedback.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">
              {feedback.type === 'success' ? '🎉' : '💡'}
            </span>
            <div>
              <div className="font-bold text-sm sm:text-base font-tamil">
                {feedback.textTa}
              </div>
              <div className="text-xs sm:text-sm opacity-80">
                {feedback.text}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
