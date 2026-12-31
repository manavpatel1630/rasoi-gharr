import { createContext, useContext, useState, useEffect } from 'react';

const AUTH_KEY = 'rasoi_ghar_user';
const ADMIN_KEY = 'rasoi_ghar_admin';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem(ADMIN_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      else localStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      if (adminUser) localStorage.setItem(ADMIN_KEY, JSON.stringify(adminUser));
      else localStorage.removeItem(ADMIN_KEY);
    } catch {
      // ignore
    }
  }, [adminUser]);

  const login = (email, name = '') => {
    const derivedName = name || email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    setUser({
      id: 'demo-user-1',
      name: derivedName,
      email,
      city: 'Ahmedabad',
      phone: '+91 98250 12345',
      preferredLanguage: 'en',
      dietaryPreference: 'Vegetarian',
      joined: '2026-01-12',
    });
  };

  const register = (data) => {
    setUser({
      id: `demo-${Date.now()}`,
      name: data.name,
      email: data.email,
      city: data.city || 'Mumbai',
      phone: data.phone || '',
      preferredLanguage: data.language || 'en',
      dietaryPreference: 'Vegetarian',
      joined: new Date().toISOString().slice(0, 10),
    });
  };

  const updateProfile = (updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  const logout = () => setUser(null);

  const adminLogin = (email) => {
    setAdminUser({
      id: 'admin-1',
      name: 'Meera Patel',
      role: 'Head Culinary Director',
      email: email || 'admin@rasoighar.in',
      phone: '+91 98250 00108',
      studio: 'Ahmedabad Culinary Studio',
    });
  };

  const updateAdminProfile = (updates) => {
    setAdminUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  const adminLogout = () => setAdminUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        updateProfile,
        logout,
        adminUser,
        adminLogin,
        updateAdminProfile,
        adminLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
