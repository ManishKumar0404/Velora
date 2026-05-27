import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { request } from '../lib/api';

const AuthContext = createContext(null);
const STORAGE_KEY = 'velora-auth';

function loadStoredAuth() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const storedAuth = typeof window !== 'undefined' ? loadStoredAuth() : null;
  const [user, setUser] = useState(storedAuth?.user ?? null);
  const [token, setToken] = useState(storedAuth?.token ?? null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hydrate = async () => {
      if (!storedAuth?.token) {
        setLoading(false);
        return;
      }

      try {
        const response = await request('/auth/me', { token: storedAuth.token });
        setUser(response.user);
        setToken(storedAuth.token);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: response.user, token: storedAuth.token }));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    hydrate();
  }, []);

  const saveAuth = (nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: nextUser, token: nextToken }));
  };

  const login = async (credentials) => {
    const response = await request('/auth/login', { method: 'POST', body: credentials });
    saveAuth(response.user, response.token);
    return response.user;
  };

  const register = async (payload) => {
    const response = await request('/auth/register', { method: 'POST', body: payload });
    saveAuth(response.user, response.token);
    return response.user;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      login,
      register,
      logout
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
