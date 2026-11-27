// LocalStorage persistence service for offline synchronization

const STORAGE_KEYS = {
  USER: 'tamil_kalvi_user',
  PROGRESS: 'tamil_kalvi_progress',
  REWARDS: 'tamil_kalvi_rewards',
  LETTERS: 'tamil_kalvi_letters',
  SETTINGS: 'tamil_kalvi_settings',
};

export const storage = {
  getUser() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      return data ? JSON.parse(data) : { id: 'default_child', name: 'இளவேந்தன் (Ilaventhan)', avatar: 'tiger', age: 7, has_pin: false };
    } catch {
      return { id: 'default_child', name: 'இளவேந்தன் (Ilaventhan)', avatar: 'tiger', age: 7, has_pin: false };
    }
  },

  setUser(user) {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (e) {
      console.warn("Storage save error", e);
    }
  },

  getRewards() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REWARDS);
      return data ? JSON.parse(data) : { total_stars: 0, total_tokens: 50, completed_levels_count: 0, badges: [] };
    } catch {
      return { total_stars: 0, total_tokens: 50, completed_levels_count: 0, badges: [] };
    }
  },

  setRewards(rewards) {
    try {
      localStorage.setItem(STORAGE_KEYS.REWARDS, JSON.stringify(rewards));
    } catch (e) {
      console.warn("Storage save error", e);
    }
  },

  getProgress() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  },

  setProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
    } catch (e) {
      console.warn("Storage save error", e);
    }
  },

  getLetters() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LETTERS);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  },

  setLetters(letters) {
    try {
      localStorage.setItem(STORAGE_KEYS.LETTERS, JSON.stringify(letters));
    } catch (e) {
      console.warn("Storage save error", e);
    }
  },

  getSettings() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : { sound: true, reduceMotion: false, darkMode: false };
    } catch {
      return { sound: true, reduceMotion: false, darkMode: false };
    }
  },

  setSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.warn("Storage save error", e);
    }
  },

  clearAll() {
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.REWARDS);
    localStorage.removeItem(STORAGE_KEYS.LETTERS);
  }
};
