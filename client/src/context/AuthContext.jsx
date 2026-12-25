import { createContext, useContext, useEffect, useState } from 'react';
import { fetchMe, loginUser, registerUser } from '../services/api';
import { getStorageItem, setStorageItem } from '../utils/storage';

const AuthContext = createContext(null);
const TOKEN_KEY = 'mca_learnhub_jwt_v1';
const USER_KEY = 'mca_learnhub_user_v1';

/**
 * Manages optional student account authentication (JWT + bcrypt on Express backend).
 * Guests can keep studying offline via localStorage; signed-in students sync progress.
 */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStorageItem(TOKEN_KEY, null));
  const [user, setUser] = useState(() => getStorageItem(USER_KEY, null));
  const [storageMode, setStorageMode] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Verify saved token against backend /api/auth/me once on load
  useEffect(() => {
    if (!token) return undefined;
    let active = true;
    fetchMe(token)
      .then((res) => {
        if (!active) return;
        setUser(res.user);
        setStorageMode(res.storageMode || null);
        setStorageItem(USER_KEY, res.user);
      })
      .catch(() => {
        if (!active) return;
        setToken(null);
        setUser(null);
        setStorageItem(TOKEN_KEY, null);
        setStorageItem(USER_KEY, null);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const persistSession = (data) => {
    setToken(data.token);
    setUser(data.user);
    setStorageMode(data.storageMode || null);
    setStorageItem(TOKEN_KEY, data.token);
    setStorageItem(USER_KEY, data.user);
  };

  const register = async ({ name, email, password }) => {
    setAuthLoading(true);
    try {
      const data = await registerUser({ name, email, password });
      persistSession(data);
      return data;
    } finally {
      setAuthLoading(false);
    }
  };

  const login = async ({ email, password }) => {
    setAuthLoading(true);
    try {
      const data = await loginUser({ email, password });
      persistSession(data);
      return data;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setStorageMode(null);
    setStorageItem(TOKEN_KEY, null);
    setStorageItem(USER_KEY, null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        storageMode,
        authLoading,
        isAuthenticated: Boolean(token && user),
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
