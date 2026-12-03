import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('krorent_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('krorent_token'));
  const [isLoading, setIsLoading] = useState(true);

  // Sync current user from server on load
  useEffect(() => {
    const fetchMe = async () => {
      if (token) {
        try {
          const res = await authService.getMe();
          if (res?.data) {
            setUser(res.data);
            localStorage.setItem('krorent_user', JSON.stringify(res.data));
          }
        } catch (err) {
          console.error('Session expired or error fetching user:', err);
          logout();
        }
      }
      setIsLoading(false);
    };

    fetchMe();
  }, [token]);

  const login = async (identifier, password) => {
    const res = await authService.login({ identifier, password });
    if (res?.data) {
      const { user: loggedInUser, accessToken } = res.data;
      setUser(loggedInUser);
      setToken(accessToken);
      localStorage.setItem('krorent_token', accessToken);
      localStorage.setItem('krorent_user', JSON.stringify(loggedInUser));
      return loggedInUser;
    }
  };

  const register = async (data) => {
    const res = await authService.register(data);
    if (res?.data) {
      const { user: registeredUser, accessToken } = res.data;
      setUser(registeredUser);
      setToken(accessToken);
      localStorage.setItem('krorent_token', accessToken);
      localStorage.setItem('krorent_user', JSON.stringify(registeredUser));
      return registeredUser;
    }
  };

  const verifyOtp = async (phone, otp) => {
    const res = await authService.verifyOtp(phone, otp);
    if (res?.data) {
      const { user: verifiedUser, accessToken } = res.data;
      setUser(verifiedUser);
      setToken(accessToken);
      localStorage.setItem('krorent_token', accessToken);
      localStorage.setItem('krorent_user', JSON.stringify(verifiedUser));
      return verifiedUser;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('krorent_token');
    localStorage.removeItem('krorent_user');
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('krorent_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        login,
        register,
        verifyOtp,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

