import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import client, { REFRESH_KEY, TOKEN_KEY } from '../api/client';

const AuthContext = createContext(null);

const STORAGE_KEY = 'transitops_auth';
const LOCAL_ACCOUNTS_KEY = 'transitops_local_accounts';
const roleToLegacyRole = { FLEET_MANAGER: 'admin', DISPATCHER: 'user', SAFETY_OFFICER: 'admin', FINANCIAL_ANALYST: 'user' };
const demoAccounts = [
  { fullName: 'TransitOps Administrator', email: 'admin@transitops.com', password: 'admin123', role: 'admin', apiRole: 'FLEET_MANAGER' },
  { fullName: 'Operations User', email: 'user@transitops.com', password: 'user123', role: 'user', apiRole: 'DISPATCHER' },
  { fullName: 'Field Agent', email: 'agent@transitops.com', password: 'agent123', role: 'agent', apiRole: 'DISPATCHER' },
];

const readLocalAccounts = () => {
  try { return JSON.parse(window.localStorage.getItem(LOCAL_ACCOUNTS_KEY) || '[]'); } catch { return []; }
};

const localUser = (account) => ({
  id: account.id || `local-${account.email}`,
  fullName: account.fullName,
  name: account.fullName,
  email: account.email,
  role: account.role || 'user',
  apiRole: account.apiRole || 'DISPATCHER',
});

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
    storage.setItem(TOKEN_KEY, data.accessToken || 'local-demo-session');
    storage.setItem(REFRESH_KEY, data.refreshToken || 'local-demo-refresh');
  };

  const signInLocally = ({ email, password, remember }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = [...readLocalAccounts(), ...demoAccounts].find((item) => item.email.toLowerCase() === normalizedEmail && item.password === password);
    if (!account) return { error: 'Invalid email or password.' };
    const nextUser = localUser(account);
    storeSession({}, remember);
    setUser(nextUser);
    return nextUser;
  };

  const login = async ({ email, password, remember = true }) => {
    try {
      const { data } = await client.post('/auth/login', { email, password });
      const nextUser = { ...data.user, name: data.user.fullName, role: roleToLegacyRole[data.user.role] || 'user', apiRole: data.user.role };
      storeSession(data, remember);
      setUser(nextUser);
      return nextUser;
    } catch (error) {
      if (!error.response || error.response.status >= 500) return signInLocally({ email, password, remember });
      return { error: error.response?.data?.message || 'Unable to sign in.' };
    }
  };

  const register = async ({ fullName, email, password, company }) => {
    try {
      const { data } = await client.post('/auth/register', { fullName, email, password });
      return { user: { ...data.user, name: data.user.fullName, role: roleToLegacyRole[data.user.role] || 'user', apiRole: data.user.role } };
    } catch (error) {
      if (error.response && error.response.status < 500) return { error: error.response.data?.message || 'Unable to create the account.' };
      const accounts = readLocalAccounts();
      const normalizedEmail = email.trim().toLowerCase();
      if ([...accounts, ...demoAccounts].some((account) => account.email.toLowerCase() === normalizedEmail)) return { error: 'An account with this email already exists.' };
      const account = { id: `local-${Date.now()}`, fullName: fullName.trim(), email: normalizedEmail, password, company: company.trim(), role: 'user', apiRole: 'DISPATCHER' };
      window.localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify([...accounts, account]));
      return { user: localUser(account) };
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
