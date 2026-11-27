import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { api } from '../services/api';
import { storage } from '../services/storage';

const ProgressContext = createContext();

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [totalStars, setTotalStars] = useState(0);
  const [totalTokens, setTotalTokens] = useState(50);
  const [completedLevelsCount, setCompletedLevelsCount] = useState(0);
  const [badges, setBadges] = useState([]);
  const [levelProgressMap, setLevelProgressMap] = useState({});
  const [letterProgressMap, setLetterProgressMap] = useState({});
  const [loading, setLoading] = useState(true);

  // Load progress and rewards
  const refreshProgress = async () => {
    if (!user?.id) return;
    try {
      const [progData, rewData, lettersData] = await Promise.allSettled([
        api.getProgress(user.id),
        api.getRewards(user.id),
        api.getLettersProgress(user.id)
      ]);

      if (rewData.status === 'fulfilled' && rewData.value) {
        setTotalStars(rewData.value.total_stars || 0);
        setTotalTokens(rewData.value.total_tokens || 50);
        setCompletedLevelsCount(rewData.value.completed_levels_count || 0);
        setBadges(rewData.value.badges || []);
      }

      if (progData.status === 'fulfilled' && progData.value?.records) {
        const map = {};
        progData.value.records.forEach((rec) => {
          const key = `${rec.game_id}_lvl_${rec.level}`;
          map[key] = rec;
        });
        setLevelProgressMap(map);
      }

      if (lettersData.status === 'fulfilled' && lettersData.value?.letters) {
        const lmap = {};
        lettersData.value.letters.forEach((l) => {
          lmap[l.id] = l;
        });
        setLetterProgressMap(lmap);
      }
    } catch (e) {
      console.warn("Failed to load full progress from backend:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProgress();
  }, [user?.id]);

  // Check if a level is unlocked
  const isLevelUnlocked = (gameId, level) => {
    if (level === 1) return true; // Level 1 is always unlocked
    const prevKey = `${gameId}_lvl_${level - 1}`;
    const prevRecord = levelProgressMap[prevKey];
    return prevRecord && (prevRecord.status === 'completed' || prevRecord.stars >= 1);
  };

  // Get stars for a level
  const getLevelStars = (gameId, level) => {
    const key = `${gameId}_lvl_${level}`;
    return levelProgressMap[key]?.stars || 0;
  };

  // Record level completion
  const recordLevelCompletion = async ({ sectionId, gameId, level, score, maxScore, hintsUsed = 0 }) => {
    const payload = {
      user_id: user.id,
      section_id: sectionId,
      game_id: gameId,
      level,
      score,
      max_score: maxScore,
      hints_used: hintsUsed,
    };

    const res = await api.completeLevel(payload);

    // Update local state immediately
    setTotalStars(res.total_stars);
    setTotalTokens(res.total_tokens);
    setCompletedLevelsCount((prev) => prev + (res.stars_earned >= 1 ? 1 : 0));

    const currentKey = `${gameId}_lvl_${level}`;
    const nextKey = `${gameId}_lvl_${level + 1}`;

    setLevelProgressMap((prev) => ({
      ...prev,
      [currentKey]: {
        game_id: gameId,
        level,
        status: res.stars_earned >= 1 ? 'completed' : 'unlocked',
        stars: Math.max(prev[currentKey]?.stars || 0, res.stars_earned),
        best_score: Math.max(prev[currentKey]?.best_score || 0, score),
      },
      ...(res.next_level_unlocked
        ? {
            [nextKey]: {
              game_id: gameId,
              level: level + 1,
              status: 'unlocked',
              stars: prev[nextKey]?.stars || 0,
            },
          }
        : {}),
    }));

    if (res.new_badges && res.new_badges.length > 0) {
      setBadges((prev) => [...prev, ...res.new_badges]);
    }

    return res;
  };

  // Record letter voice verification
  const recordLetterVerification = async ({ letterId, spokenText, alternatives }) => {
    const payload = {
      user_id: user.id,
      letter_id: letterId,
      spoken_text: spokenText,
      alternatives: alternatives || [],
    };

    const res = await api.verifyLetterSpeech(payload);

    if (res.is_correct) {
      setTotalStars((prev) => prev + (res.stars_earned || 0));
      setTotalTokens((prev) => prev + (res.tokens_earned || 0));

      setLetterProgressMap((prev) => ({
        ...prev,
        [letterId]: {
          ...prev[letterId],
          status: 'completed',
          accuracy_score: res.accuracy_score,
        },
        ...(res.unlocked_next_letter_id
          ? {
              [res.unlocked_next_letter_id]: {
                ...prev[res.unlocked_next_letter_id],
                status: 'unlocked',
              },
            }
          : {}),
      }));

      if (res.new_badge) {
        setBadges((prev) => [...prev, res.new_badge]);
      }
    }

    return res;
  };

  return (
    <ProgressContext.Provider
      value={{
        totalStars,
        totalTokens,
        completedLevelsCount,
        badges,
        levelProgressMap,
        letterProgressMap,
        isLevelUnlocked,
        getLevelStars,
        recordLevelCompletion,
        recordLetterVerification,
        refreshProgress,
        loading,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  return useContext(ProgressContext);
}
