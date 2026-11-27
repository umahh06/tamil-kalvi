// API service client with automatic offline fallback
import { storage } from './storage';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

async function request(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.detail || `Request failed: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.warn(`API call failed for ${endpoint}:`, error.message);
    throw error;
  }
}

export const api = {
  // Dashboard
  async getDashboard(userId) {
    try {
      return await request(`/dashboard/${userId}`);
    } catch {
      // Fallback from localStorage
      const user = storage.getUser();
      const rewards = storage.getRewards();
      return {
        user,
        stats: {
          total_stars: rewards.total_stars || 0,
          total_tokens: rewards.total_tokens || 50,
          completed_levels: rewards.completed_levels_count || 0,
          completed_letters: 0,
          overall_progress_percentage: 10
        },
        sections: [
          {
            id: "marutham",
            name: "Marutham",
            name_ta: "மருதம்",
            landscape: "Agri & Fields",
            description: "Explore village life, green crops, animals and farming puzzles.",
            completed_levels: 0,
            total_levels: 30,
            percentage: 0,
            theme_color: "#15803D",
            icon: "🌾",
            route: "/section/marutham"
          },
          {
            id: "neithal",
            name: "Neithal",
            name_ta: "நெய்தல்",
            landscape: "Sea & Shore",
            description: "Discover sea animals, marine biodiversity and traditional boats.",
            completed_levels: 0,
            total_levels: 30,
            percentage: 0,
            theme_color: "#0369A1",
            icon: "🌊",
            route: "/section/neithal"
          },
          {
            id: "paalai",
            name: "Paalai",
            name_ta: "பாலை",
            landscape: "Desert & Dunes",
            description: "Venture into golden sand dunes, desert wildlife and word puzzles.",
            completed_levels: 0,
            total_levels: 30,
            percentage: 0,
            theme_color: "#B45309",
            icon: "🏜️",
            route: "/section/paalai"
          },
          {
            id: "tamil_letters",
            name: "Tamil Letters",
            name_ta: "தமிழ் எழுத்துக்கள்",
            landscape: "Voice & Script",
            description: "Master 247 Tamil letters with real-time AI voice recognition.",
            completed_levels: 0,
            total_levels: 247,
            percentage: 0,
            theme_color: "#6D28D9",
            icon: "🗣️",
            route: "/letters"
          }
        ],
        recent_achievements: rewards.badges || [],
        resume_shortcut: {
          title: "Continue Tamil Letters Practice",
          title_ta: "தமிழ் எழுத்துப் பயிற்சி தொடர்க",
          subtitle: "Start with letter 'அ' (a)",
          route: "/letters"
        }
      };
    }
  },

  // Users
  async getUser(userId) {
    try {
      return await request(`/users/${userId}`);
    } catch {
      return storage.getUser();
    }
  },

  async updateUser(userId, data) {
    try {
      const res = await request(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      storage.setUser(res);
      return res;
    } catch {
      const updated = { ...storage.getUser(), ...data };
      storage.setUser(updated);
      return updated;
    }
  },

  async resetProgress(userId, pin = '') {
    try {
      return await request(`/users/${userId}/reset?pin=${encodeURIComponent(pin)}`, {
        method: 'POST',
      });
    } finally {
      storage.clearAll();
    }
  },

  // Progress
  async getProgress(userId) {
    try {
      return await request(`/progress/${userId}`);
    } catch {
      return { user_id: userId, records: storage.getProgress() };
    }
  },

  async completeLevel(payload) {
    try {
      const res = await request('/progress/complete-level', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      // Sync local storage rewards
      const current = storage.getRewards();
      storage.setRewards({
        ...current,
        total_stars: res.total_stars,
        total_tokens: res.total_tokens,
        completed_levels_count: (current.completed_levels_count || 0) + 1,
        badges: [...(current.badges || []), ...(res.new_badges || [])]
      });
      return res;
    } catch (e) {
      console.warn("Falling back to local level completion logic", e);
      // Local fallback calculation
      const stars = payload.score / payload.max_score >= 0.9 ? 3 : (payload.score / payload.max_score >= 0.7 ? 2 : 1);
      const tokens = 20 + stars * 10;
      const current = storage.getRewards();
      const updatedStars = (current.total_stars || 0) + stars;
      const updatedTokens = (current.total_tokens || 50) + tokens;
      storage.setRewards({
        ...current,
        total_stars: updatedStars,
        total_tokens: updatedTokens,
      });
      return {
        stars_earned: stars,
        tokens_earned: tokens,
        next_level_unlocked: payload.level < 5 ? payload.level + 1 : null,
        new_badges: [],
        total_stars: updatedStars,
        total_tokens: updatedTokens,
        message: "Level Completed!",
        message_ta: "நிலை முடிந்தது!"
      };
    }
  },

  // Rewards
  async getRewards(userId) {
    try {
      return await request(`/rewards/${userId}`);
    } catch {
      const rew = storage.getRewards();
      return {
        user_id: userId,
        total_stars: rew.total_stars || 0,
        total_tokens: rew.total_tokens || 50,
        completed_levels_count: rew.completed_levels_count || 0,
        progress_percentage: 15,
        badges: rew.badges || [],
        section_breakdown: [
          { section: "Marutham", section_ta: "மருதம்", completed: 3, total: 30, color: "#15803D" },
          { section: "Neithal", section_ta: "நெய்தல்", completed: 2, total: 30, color: "#0369A1" },
          { section: "Paalai", section_ta: "பாலை", completed: 1, total: 30, color: "#B45309" }
        ]
      };
    }
  },

  // Tamil Letters
  async getLetters(category = null) {
    const query = category ? `?category=${category}` : '';
    return await request(`/letters${query}`);
  },

  async getLettersProgress(userId) {
    try {
      return await request(`/letters/progress/${userId}`);
    } catch {
      return {
        user_id: userId,
        total_letters: 247,
        completed_count: 0,
        remaining_count: 247,
        letters: []
      };
    }
  },

  async verifyLetterSpeech(payload) {
    return await request('/letters/verify', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // Fallback Backend STT
  async recognizeAudioFallback(audioBase64, expectedLetter = null) {
    return await request('/speech/recognize-json', {
      method: 'POST',
      body: JSON.stringify({ audio_base64: audioBase64, expected_letter: expectedLetter }),
    });
  }
};
