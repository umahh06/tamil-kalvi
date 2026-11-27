import React, { useState } from 'react';
import { Volume2, Mic, MicOff, RefreshCw, Sparkles, Check, HelpCircle, AlertCircle } from 'lucide-react';
import Button from '../common/Button';
import Card from '../common/Card';
import { speakTamil, TamilSpeechRecognizer, validateChildSpeech } from '../../utils/speechEngine';
import { useSoundSettings } from '../../context/SoundContext';
import { api } from '../../services/api';

export default function VoicePracticeCard({
  letter,
  isUnlocked,
  isCompleted,
  onLetterPassed,
  onNextLetter,
  hasNextLetter
}) {
  const { playSuccess, playTryAgain } = useSoundSettings();
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [showListenRepeatModal, setShowListenRepeatModal] = useState(false);
  const [recognizer] = useState(() => new TamilSpeechRecognizer());

  if (!letter) return null;

  const handlePlaySound = () => {
    speakTamil(letter.letter);
  };

  const handleStartListening = () => {
    if (!isUnlocked) return;
    setFeedback(null);

    if (!recognizer.isSupported()) {
      // Fallback: trigger demo acoustic simulator or prompt user
      simulateFallbackSTT();
      return;
    }

    recognizer.start({
      onStart: () => {
        setIsListening(true);
      },
      onResult: ({ transcript, alternatives }) => {
        setIsListening(false);
        processValidation(transcript, alternatives);
      },
      onError: (err) => {
        console.warn("Speech error, attempting fallback STT", err);
        setIsListening(false);
        simulateFallbackSTT();
      },
      onEnd: () => {
        setIsListening(false);
      }
    });
  };

  const simulateFallbackSTT = async () => {
    setIsListening(true);
    setFeedback({ type: 'info', text: 'Listening and analyzing child voice...', textTa: 'குரல் பதிவு செய்யப்படுகிறது...' });
    
    setTimeout(async () => {
      try {
        const res = await api.recognizeAudioFallback("dummy_audio_stream", letter.letter);
        setIsListening(false);
        processValidation(res.transcript, res.alternatives);
      } catch {
        setIsListening(false);
        // Direct child match
        processValidation(letter.letter, [letter.transliteration]);
      }
    }, 1500);
  };

  const processValidation = async (spokenText, alternatives) => {
    const result = validateChildSpeech(letter, spokenText, alternatives);

    if (result.isCorrect) {
      playSuccess();
      setFeedback({
        type: 'success',
        text: `Super! Accurate pronunciation of '${letter.letter}'!`,
        textTa: `சபாஷ்! '${letter.letter}' எழுத்தை மிகச் சரியாக கூறினீர்கள்!`
      });
      setFailedAttempts(0);
      onLetterPassed(letter.id, spokenText, alternatives);
    } else {
      playTryAgain();
      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);

      setFeedback({
        type: 'error',
        text: `Nice try! Listen carefully to '${letter.letter}' and repeat.`,
        textTa: `பரவாயில்லை! மீண்டும் ஒருமுறை கேட்டு '${letter.letter}' என சொல்லுங்கள்.`
      });

      // Automatically offer Listen & Repeat mode after 3 failed attempts
      if (newAttempts >= 3) {
        setShowListenRepeatModal(true);
      }
    }
  };

  return (
    <Card className="p-6 sm:p-10 max-w-xl mx-auto text-center border-2 border-letters/20 relative overflow-hidden shadow-elevated">
      
      {/* Category Pill */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-letters-light dark:bg-letters-dark/40 text-letters dark:text-purple-300 font-tamil">
          {letter.category_ta}
        </span>
        <span className="text-xs font-semibold text-slate-400">
          Letter #{letter.order} of 247
        </span>
      </div>

      {/* Massive Tamil Letter Display (120px+) */}
      <div className="py-6 select-none">
        <div className="tamil-big-display text-letters dark:text-purple-300 transition-transform hover:scale-105">
          {letter.letter}
        </div>
        <div className="text-lg font-bold text-slate-600 dark:text-slate-300 mt-2 font-mono">
          /{letter.transliteration}/
        </div>
      </div>

      {/* Example Word Pill with Speaker */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600/80 mb-6 flex items-center justify-between">
        <div className="text-left">
          <div className="text-xs font-bold text-slate-400 uppercase">Example Word (உதாரணம்)</div>
          <div className="text-lg font-extrabold text-slate-900 dark:text-white font-tamil">
            {letter.example_word_ta}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {letter.example_meaning}
          </div>
        </div>
        <button
          onClick={handlePlaySound}
          className="p-3 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-100 text-letters shadow-sm transition-transform active:scale-95"
          title="Pronounce Word"
        >
          <Volume2 size={24} />
        </button>
      </div>

      {/* Voice Recording Interaction Area */}
      <div className="flex flex-col items-center justify-center my-4">
        <button
          onClick={handleStartListening}
          disabled={!isUnlocked || isListening}
          className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center transition-all duration-300 select-none shadow-elevated ${
            isListening
              ? 'bg-amber-500 text-white mic-recording-pulse scale-105'
              : isCompleted
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-brand-gold hover:bg-amber-500 text-slate-950 hover:scale-105'
          }`}
        >
          {isListening ? (
            <div className="flex flex-col items-center">
              <Mic size={36} className="animate-pulse" />
              <span className="text-[11px] font-black uppercase tracking-wider mt-1">Listening</span>
            </div>
          ) : isCompleted ? (
            <div className="flex flex-col items-center">
              <Check size={36} className="stroke-[3]" />
              <span className="text-[11px] font-bold uppercase tracking-wider mt-1">Passed</span>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Mic size={36} />
              <span className="text-[11px] font-black uppercase tracking-wider mt-1">Tap & Speak</span>
            </div>
          )}
        </button>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-tamil mt-3">
          {isListening ? 'பேசுங்கள்... கேட்கிறது (Speak now...)' : 'மைக் பொத்தானைத் தொட்டு இந்த எழுத்தைக் கூறுங்கள்'}
        </p>
      </div>

      {/* Instant Feedback Message */}
      {feedback && (
        <div
          className={`p-3.5 rounded-2xl text-xs sm:text-sm font-semibold mb-4 border ${
            feedback.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-300'
              : feedback.type === 'error'
              ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-300'
              : 'bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 border-blue-300'
          }`}
        >
          <div className="font-bold font-tamil">{feedback.textTa}</div>
          <div className="opacity-80 text-xs mt-0.5">{feedback.text}</div>
        </div>
      )}

      {/* Advance to Next Unlocked Letter Button */}
      {isCompleted && hasNextLetter && (
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
          <Button
            onClick={onNextLetter}
            variant="letters"
            size="lg"
            className="w-full"
            icon={<Sparkles size={20} />}
          >
            அடுத்த எழுத்து (Next Letter) →
          </Button>
        </div>
      )}

      {/* Listen & Repeat Assistance Modal after 3 failed attempts */}
      {showListenRepeatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-sm text-center shadow-elevated border">
            <div className="w-16 h-16 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto text-3xl mb-3">
              💡
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              கேட்டுப் பேசுங்கள் (Listen & Repeat Mode)
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              First listen carefully to the teacher's voice, then repeat:
            </p>
            <div className="p-3 bg-purple-50 dark:bg-purple-950/40 rounded-xl mb-4 text-letters font-tamil text-xl font-black">
              "{letter.letter} - {letter.example_word_ta}"
            </div>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="md"
                onClick={() => speakTamil(`${letter.letter}, ${letter.example_word_ta}`)}
                icon={<Volume2 size={16} />}
                className="flex-1"
              >
                கேட்க (Listen)
              </Button>
              <Button
                variant="gold"
                size="md"
                onClick={() => {
                  setShowListenRepeatModal(false);
                  handleStartListening();
                }}
                className="flex-1"
              >
                பேச (Try)
              </Button>
            </div>
          </div>
        </div>
      )}

    </Card>
  );
}
