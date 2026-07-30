import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import client, { REFRESH_KEY, TOKEN_KEY } from '../api/client';

const AuthContext = createContext(null);

const STORAGE_KEY = 'transitops_auth';
const roleToLegacyRole = { FLEET_MANAGER: 'admin', DISPATCHER: 'user', SAFETY_OFFICER: 'admin', FINANCIAL_ANALYST: 'user' };

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    if (typeof window === 'undefined') return null;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const storeSession = (data, remember = true) => {
    const storage = remember ? window.localStorage : window.sessionStorage;
    storage.setItem(TOKEN_KEY, data.accessToken);
    storage.setItem(REFRESH_KEY, data.refreshToken);
  };

  const login = async ({ email, password, remember = true }) => {
    try {
      const { data } = await client.post('/auth/login', { email, password });
      const nextUser = { ...data.user, name: data.user.fullName, role: roleToLegacyRole[data.user.role] || 'user', apiRole: data.user.role };
      storeSession(data, remember);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      return { error: error.response?.data?.message || 'Unable to reach the authentication service.' };
    }
  };

  const register = async ({ fullName, email, password, company }) => {
    try {
      const { data } = await client.post('/auth/register', { fullName, email, password });
      return { user: { ...data.user, name: data.user.fullName, role: roleToLegacyRole[data.user.role] || 'user', apiRole: data.user.role } };
    } catch (error) {
      return { error: error.response?.data?.message || 'Unable to reach the authentication service.' };
    }
  };

  const logout = () => {
    setUser(null);
    window.sessionStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(TOKEN_KEY); window.localStorage.removeItem(REFRESH_KEY); window.sessionStorage.removeItem(TOKEN_KEY); window.sessionStorage.removeItem(REFRESH_KEY);
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
