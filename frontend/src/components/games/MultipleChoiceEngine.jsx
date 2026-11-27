import React from 'react';
import { Volume2, CheckCircle2, XCircle } from 'lucide-react';
import Card from '../common/Card';
import { speakTamil } from '../../utils/speechEngine';

export default function MultipleChoiceEngine({
  question,
  selectedAnswer,
  onSelectAnswer,
  isAnswerSubmitted,
  isCorrect
}) {
  if (!question) return null;

  return (
    <Card className="p-6 sm:p-10 flex flex-col items-center text-center">
      
      {/* Visual illustration / Emoji */}
      {question.image && (
        <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center text-6xl sm:text-7xl shadow-inner border border-slate-100 dark:border-slate-700 mb-6 transition-transform hover:scale-105 select-none">
          {question.image}
        </div>
      )}

      {/* Question Text */}
      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white max-w-xl mb-1.5 leading-snug">
        {question.question}
      </h3>
      {question.questionTa && (
        <p className="text-base sm:text-lg font-semibold text-brand-navy dark:text-blue-400 font-tamil max-w-xl mb-6">
          {question.questionTa}
        </p>
      )}

      {/* Answer Options Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl mt-2">
        {question.options.map((opt, idx) => {
          const isSelected = selectedAnswer === opt;
          const isThisCorrect = opt === question.correctAnswer;

          let btnStyles = "bg-slate-50 hover:bg-slate-100 dark:bg-slate-700/60 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-600";
          
          if (isAnswerSubmitted) {
            if (isThisCorrect) {
              btnStyles = "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500";
            } else if (isSelected && !isCorrect) {
              btnStyles = "bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200 ring-2 ring-rose-500";
            } else {
              btnStyles = "opacity-40 border-transparent bg-slate-100 dark:bg-slate-800";
            }
          } else if (isSelected) {
            btnStyles = "bg-blue-50 dark:bg-blue-950/60 border-brand-navy dark:border-blue-400 text-brand-navy dark:text-blue-300 ring-2 ring-brand-navy";
          }

          return (
            <button
              key={idx}
              onClick={() => onSelectAnswer(opt)}
              disabled={isAnswerSubmitted}
              className={`p-4 rounded-2xl border-2 font-medium text-left flex items-center justify-between transition-all duration-200 min-h-[56px] select-none ${btnStyles}`}
            >
              <span className="text-base font-tamil font-semibold">{opt}</span>
              {isAnswerSubmitted && isThisCorrect && (
                <CheckCircle2 size={20} className="text-emerald-600 shrink-0 ml-2" />
              )}
              {isAnswerSubmitted && isSelected && !isCorrect && (
                <XCircle size={20} className="text-rose-600 shrink-0 ml-2" />
              )}
            </button>
          );
        })}
      </div>

    </Card>
  );
}
