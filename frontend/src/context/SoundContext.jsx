import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../services/storage';
import {
  playSuccessChime,
  playTryAgainChime,
  playCoinChime,
  playLevelCompleteFanfare,
  playCardFlipSound
} from '../utils/audioSynth';

const SoundContext = createContext();

export function SoundProvider({ children }) {
  const [settings, setSettings] = useState(() => storage.getSettings());

  useEffect(() => {
    storage.setSettings(settings);
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const toggleSound = () => {
    setSettings((prev) => ({ ...prev, sound: !prev.sound }));
  };

  const toggleMotion = () => {
    setSettings((prev) => ({ ...prev, reduceMotion: !prev.reduceMotion }));
  };

  const toggleDarkMode = () => {
    setSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const playSuccess = () => playSuccessChime(settings.sound);
  const playTryAgain = () => playTryAgainChime(settings.sound);
  const playCoin = () => playCoinChime(settings.sound);
  const playFanfare = () => playLevelCompleteFanfare(settings.sound);
  const playFlip = () => playCardFlipSound(settings.sound);

  return (
    <SoundContext.Provider
      value={{
        soundEnabled: settings.sound,
        toggleSound,
        reduceMotion: settings.reduceMotion,
        toggleMotion,
        darkMode: settings.darkMode,
        toggleDarkMode,
        playSuccess,
        playTryAgain,
        playCoin,
        playFanfare,
        playFlip
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSoundSettings() {
  return useContext(SoundContext);
}
