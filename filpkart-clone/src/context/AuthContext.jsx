import { createContext, useState, useCallback, useMemo, useEffect } from 'react';
import { loginUser, registerUser } from '../lib/auth';

export const AuthContext = createContext(null);

const TOKEN_KEY = 'flipkart_token';
const USER_KEY = 'flipkart_user';

function readStorage() {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

function writeStorage(token, user) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn('[AuthContext] localStorage write failed:', err);
    }
  }
}

export function AuthProvider({ children }) {
  const [state, setState] = useState(() => readStorage());

  const login = useCallback(async (username, password) => {
    const userData = await loginUser({ username, password });
    const { token, refreshToken, ...user } = userData;
    writeStorage(token, user);
    setState({ token, user });
    return user;
  }, []);

  const signup = useCallback(async (formData) => {
    const userData = await registerUser(formData);
    const { token, ...user } = userData;
    writeStorage(token, user);
    setState({ token, user });
    return user;
  }, []);

  const logout = useCallback(() => {
    writeStorage(null, null);
    setState({ token: null, user: null });
  }, []);

  const updateUser = useCallback((fields) => {
    setState((prev) => {
      const updated = { ...prev.user, ...fields };
      writeStorage(prev.token, updated);
      return { ...prev, user: updated };
    });
  }, []);

  // Cross-tab logout: if another tab removes the token, log out here too
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === TOKEN_KEY && !e.newValue) {
        setState({ token: null, user: null });
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const value = useMemo(() => ({
    user: state.user,
    token: state.token,
    isAuthenticated: !!state.token && !!state.user,
    login,
    signup,
    logout,
    updateUser,
  }), [state, login, signup, logout, updateUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
