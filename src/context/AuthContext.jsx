import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

/**
 * AuthProvider - Context provider untuk autentikasi user
 * Token disimpan di localStorage, siap diintegrasikan dengan Laravel Sanctum / JWT
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('mahamora_token'));
  const [loading, setLoading] = useState(true);

  // Ambil data user dari token saat mount
  useEffect(() => {
    if (token) {
      // Contoh: panggil /me endpoint untuk validasi token
      // Sementara simulasi langsung set user dari localStorage
      const storedUser = localStorage.getItem('mahamora_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
    setLoading(false);
  }, [token]);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('mahamora_token', authToken);
    localStorage.setItem('mahamora_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('mahamora_token');
    localStorage.removeItem('mahamora_user');
  };

  const isAuthenticated = !!token && !!user;

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook untuk menggunakan auth context
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus digunakan di dalam AuthProvider');
  return ctx;
};

export default AuthContext;
