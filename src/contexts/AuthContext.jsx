import { createContext, useContext, useState, useEffect } from 'react';
import https from '../Component/https';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    console.log('🔍 Checking auth status via cookies...');

    try {
      console.log('📡 Fetching user profile...');
      const res = await https.post('/user/Profile');
      console.log('✅ Profile fetched successfully:', res.data);

      if (res.data.status === 'success') {
        setUser(res.data.data);
        setIsAuthenticated(true);
      } else {
        throw new Error('Invalid response status');
      }
    } catch (error) {
      console.error('❌ Auth check failed:', error);
      setIsAuthenticated(false);
      setUser(null);
    }
    setLoading(false);
  };

  const login = async () => {
    try {
      console.log('🔐 Processing login via cookies...');

      // جلب بيانات المستخدم (التوكن في الـ cookies)
      const res = await https.post('/user/Profile');
      console.log('✅ Profile fetched after login:', res.data);

      if (res.data.status === 'success') {
        setUser(res.data.data);
        setIsAuthenticated(true);
        console.log('🎉 Login completed successfully');
        return res.data.data;
      } else {
        throw new Error('Failed to fetch user profile');
      }
    } catch (error) {
      console.error('❌ Login process failed:', error);
      setIsAuthenticated(false);
      setUser(null);
      throw error;
    }
  };

  const logout = async () => {
    try {
      console.log('🚪 Logging out...');
      await https.post('/user/logout');
    } catch (error) {
      console.error('❌ Logout error:', error);
    } finally {
      // الـ cookies ستتمسح من الـ backend
      setIsAuthenticated(false);
      setUser(null);
      console.log('✅ Logout completed');
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      user,
      loading,
      login,
      logout,
      checkAuth
    }}>
      {children}
    </AuthContext.Provider>
  );
};