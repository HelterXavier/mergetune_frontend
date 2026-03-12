import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AuthProviderProps, User  } from './authContext.types';
import api from '../services/api';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('access_token');

    if (storedUser && token) {
      api.defaults.headers.Authorization = `Bearer ${token}`;
      return JSON.parse(storedUser);
    }

    return null;
  });

  const [loading, setLoading] = useState(false);

  const login = async (username: string, password: string) => {
    setLoading(true);

    const response = await api.post('/token', {
      username,
      password,
    });

    const { user, access_token } = response.data;

    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('access_token', access_token);

    api.defaults.headers.Authorization = `Bearer ${access_token}`;
    setUser(user);

    setLoading(false);
    navigate('/');
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');

    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        authenticated: !!user,
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
