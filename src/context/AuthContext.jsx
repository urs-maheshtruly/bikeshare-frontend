import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/auth.service';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('bikerent_token');
      const userStr = localStorage.getItem('bikerent_user');

      if (token && userStr) {
        const userData = JSON.parse(userStr);
        setUser(userData);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('bikerent_token');
      localStorage.removeItem('bikerent_user');
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      const { user: userData, token } = response.data;

      localStorage.setItem('bikerent_token', token);
      localStorage.setItem('bikerent_user', JSON.stringify(userData));

      setUser(userData);
      setIsAuthenticated(true);
      toast.success(`Welcome back, ${userData.username || userData.name}!`);

      return userData;
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      throw error;
    }
  };

  const registerRenter = async (userData) => {
    try {
      const response = await authService.registerRenter(userData);
      const { user: newUser, token } = response.data;

      localStorage.setItem('bikerent_token', token);
      localStorage.setItem('bikerent_user', JSON.stringify(newUser));

      setUser(newUser);
      setIsAuthenticated(true);
      toast.success('Registration successful! Welcome to BikeRent Pro!');

      return newUser;
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      toast.error(message);
      throw error;
    }
  };

  const registerOwner = async (ownerData) => {
    try {
      const response = await authService.registerOwner(ownerData);
      const { user: newUser, token } = response.data;

      localStorage.setItem('bikerent_token', token);
      localStorage.setItem('bikerent_user', JSON.stringify(newUser));

      setUser(newUser);
      setIsAuthenticated(true);
      toast.success('Registration successful! Welcome to BikeRent Pro!');

      return newUser;
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      toast.error(message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('bikerent_token');
      localStorage.removeItem('bikerent_user');
      setUser(null);
      setIsAuthenticated(false);
      toast.success('Logged out successfully');
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await authService.updateProfile(profileData);
      const updatedUser = response.data.user;

      localStorage.setItem('bikerent_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      toast.success('Profile updated successfully');

      return updatedUser;
    } catch (error) {
      const message = error.response?.data?.message || 'Profile update failed';
      toast.error(message);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    registerRenter,
    registerOwner,
    updateProfile,
    checkAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
