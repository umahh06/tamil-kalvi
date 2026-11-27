import React, { useState } from 'react';
import { User, Volume2, Moon, Sun, Lock, RotateCcw, Shield, Check, Save } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { useAuth } from '../context/AuthContext';
import { useSoundSettings } from '../context/SoundContext';

export default function ProfileSettingsPage() {
  const { user, updateProfile, resetAllProgress, loading } = useAuth();
  const { soundEnabled, toggleSound, reduceMotion, toggleMotion, darkMode, toggleDarkMode } = useSoundSettings();

  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || 'tiger');
  const [age, setAge] = useState(user?.age || 7);
  const [parentPin, setParentPin] = useState('');
  const [showSavedToast, setShowSavedToast] = useState(false);

  // Reset modal state
  const [showResetModal, setShowResetModal] = useState(false);
  const [enteredPin, setEnteredPin] = useState('');
  const [resetError, setResetError] = useState('');

  const avatarOptions = [
    { id: 'tiger', name: 'புலி (Tiger)', emoji: '🐯' },
    { id: 'elephant', name: 'யானை (Elephant)', emoji: '🐘' },
    { id: 'peacock', name: 'மயில் (Peacock)', emoji: '🦚' },
    { id: 'parrot', name: 'கிளி (Parrot)', emoji: '🦜' },
    { id: 'deer', name: 'மான் (Deer)', emoji: '🦌' }
  ];

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    await updateProfile({
      name,
      avatar,
      age: parseInt(age, 10),
      parent_pin: parentPin ? parentPin : undefined,
    });
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3000);
  };

  const handleConfirmReset = async () => {
    setResetError('');
    try {
      await resetAllProgress(enteredPin);
    } catch (e) {
      setResetError(e.message || 'Invalid PIN');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-kolam-pattern">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">
          Child Profile & Settings
        </h1>
        <p className="text-sm text-slate-500 font-tamil mt-1">
          மாணவர் சுயவிவரம் மற்றும் பெற்றோர் அமைப்புகள்
        </p>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        
        {/* Avatar Picker Card */}
        <Card className="p-6 sm:p-8">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Choose Learning Avatar (அவதாரம்)
          </h3>
          <p className="text-xs text-slate-500 mb-6 font-tamil">
            உங்களுக்குப் பிடித்த தமிழ் விலங்கு அவதாரத்தைத் தேர்ந்தெடுக்கவும்
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {avatarOptions.map((opt) => {
              const isSelected = avatar === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAvatar(opt.id)}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-brand-navy ring-2 ring-brand-navy scale-105 shadow-md'
                      : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="text-5xl mb-2">{opt.emoji}</span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-tamil text-center leading-tight">
                    {opt.name}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Basic Info */}
        <Card className="p-6 sm:p-8">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Student Information (மாணவர் விவரங்கள்)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                Child Name (பெயர்)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. இளவேந்தன் / Ananya"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                Age (வயது)
              </label>
              <input
                type="number"
                min="3"
                max="14"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand-navy"
              />
            </div>
          </div>
        </Card>

        {/* Audio, Theme and Accessibility Card */}
        <Card className="p-6 sm:p-8 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Accessibility & Sound (ஒலி மற்றும் காட்சி அமைப்புகள்)
          </h3>

          {/* Sound Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                Audio Sound Effects & Chimes
              </div>
              <div className="text-xs text-slate-500 font-tamil">
                வெற்றி மற்றும் விளையாட்டு ஒலிகளை இயக்குதல்
              </div>
            </div>
            <button
              type="button"
              onClick={toggleSound}
              className={`w-12 h-7 rounded-full p-1 transition-colors ${soundEnabled ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-600'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${soundEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                Dark Mode (இருண்ட பயன்முறை)
              </div>
              <div className="text-xs text-slate-500 font-tamil">
                இரவு நேரக் கற்றலுக்கான மென்மையான பின்னணி
              </div>
            </div>
            <button
              type="button"
              onClick={toggleDarkMode}
              className={`w-12 h-7 rounded-full p-1 transition-colors ${darkMode ? 'bg-brand-navy' : 'bg-slate-300 dark:bg-slate-600'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* Reduced Motion Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                Reduce Animations (அசைவுகளைக் குறைத்தல்)
              </div>
              <div className="text-xs text-slate-500 font-tamil">
                கவனச்சிதறலைத் தவிர்க்க அசைவுகளைக் குறைக்கவும்
              </div>
            </div>
            <button
              type="button"
              onClick={toggleMotion}
              className={`w-12 h-7 rounded-full p-1 transition-colors ${reduceMotion ? 'bg-brand-navy' : 'bg-slate-300 dark:bg-slate-600'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${reduceMotion ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </Card>

        {/* Parent Security PIN Card */}
        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={20} className="text-brand-navy dark:text-blue-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Parent Security PIN (பெற்றோர் பாதுகாப்பு பின்)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-tamil">
            முன்னேற்றத்தை அழிக்காமல் பாதுகாக்க 4-இலக்க பின் எண்ணை அமைக்கலாம் (Optional).
          </p>

          <div className="max-w-xs">
            <input
              type="password"
              maxLength="4"
              value={parentPin}
              onChange={(e) => setParentPin(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g. 1234"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-navy"
            />
          </div>
        </Card>

        {/* Save & Reset Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <Button
            type="submit"
            variant="gold"
            size="lg"
            disabled={loading}
            icon={<Save size={20} />}
            className="w-full sm:w-auto shadow-glow-gold"
          >
            {loading ? 'சேமிக்கப்படுகிறது...' : 'சுயவிவரத்தைச் சேமிக்க (Save Profile)'}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={() => setShowResetModal(true)}
            icon={<RotateCcw size={16} className="text-rose-600" />}
            className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
          >
            முன்னேற்றத்தை மீட்டமை (Reset Progress)
          </Button>
        </div>

      </form>

      {/* Saved Toast */}
      {showSavedToast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-emerald-600 text-white shadow-elevated flex items-center gap-2 animate-bounce">
          <Check size={20} />
          <span className="font-bold text-sm">Profile settings saved successfully!</span>
        </div>
      )}

      {/* PIN-Protected Reset Confirmation Modal */}
      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset All Progress?"
        titleTa="முழு முன்னேற்றத்தையும் மீட்டமைக்க வேண்டுமா?"
      >
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
          This will reset all earned stars, tokens, unlocked levels, and letters. This action cannot be undone.
        </p>

        {user?.has_pin && (
          <div className="mb-4">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Enter Parent PIN to confirm:
            </label>
            <input
              type="password"
              maxLength="4"
              value={enteredPin}
              onChange={(e) => setEnteredPin(e.target.value.replace(/\D/g, ''))}
              placeholder="4-digit PIN"
              className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-center font-mono text-lg"
            />
            {resetError && <p className="text-xs text-rose-500 mt-1">{resetError}</p>}
          </div>
        )}

        <div className="flex gap-3 mt-6">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setShowResetModal(false)}
            className="flex-1"
          >
            ரத்துசெய் (Cancel)
          </Button>
          <Button
            variant="danger"
            size="md"
            onClick={handleConfirmReset}
            className="flex-1"
          >
            ஆம், மீட்டமைக்க (Reset)
          </Button>
        </div>
      </Modal>

    </div>
  );
}
