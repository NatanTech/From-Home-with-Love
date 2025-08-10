import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!token) return setUser(null);
    axios.get(`${API}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` }})
      .then((r) => setUser(r.data.user))
      .catch(() => setUser(null));
  }, [token]);

  const value = useMemo(() => ({ token, setToken, user, setUser }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }


