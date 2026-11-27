import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { api } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.getUser());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Sync with backend child profile on mount
    api.getUser(user.id)
      .then((data) => {
        if (data) {
          setUser(data);
          storage.setUser(data);
        }
      })
      .catch((e) => console.warn("Failed to fetch user from backend, using local:", e));
  }, []);

  const updateProfile = async (updates) => {
    setLoading(true);
    try {
      const updated = await api.updateUser(user.id, updates);
      setUser(updated);
      storage.setUser(updated);
      return updated;
    } finally {
      setLoading(false);
    }
  };

  const resetAllProgress = async (pin = '') => {
    setLoading(true);
    try {
      await api.resetProgress(user.id, pin);
      storage.clearAll();
      window.location.reload();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, updateProfile, resetAllProgress, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
