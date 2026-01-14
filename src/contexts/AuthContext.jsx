import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import https, { showGlobalModal } from '../Component/https';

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
  const [authChecked, setAuthChecked] = useState(false);

  const checkAuth = useCallback(async () => {
    // تجنب multiple calls
    if (authChecked) return;

    // console.log('🔍 Checking auth status via cookies...');
    setLoading(true);

    try {
      const res = await https.post('/user/Profile');
      console.log('✅ Profile fetched successfully');
      if (localStorage.getItem('ID')===null) {
        localStorage.setItem('ID',res.data.data.id);
        
      }
      if (res.data.status === 'success') {
        setUser(res.data.data);
        // If account is pending, show modal immediately
        if (res.data.data && res.data.data.status === 'pending') {
          showGlobalModal({
            type: 'pending',
            title: 'The account has been temporarily disabled.',
            message: res.data.data.suspended_reason || 'Your account has been temporarily disabled due to country change or offer availability. Please contact support.'
          });
        }
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      // console.error('❌ Auth check failed');
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setLoading(false);
      setAuthChecked(true);
    }
  }, [authChecked]);

  const login = useCallback(async (waitForCookie = false) => {
    try {
      console.log('🔐 Processing login via cookies...');

      // انتظار قصير للسماح للكوكيز بالحفظ إذا لزم الأمر
      if (waitForCookie) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      const res = await https.post('/user/Profile');
      console.log('✅ Profile fetched after login');

      if (res.data.status === 'success') {
        setUser(res.data.data);
        setIsAuthenticated(true);
        setAuthChecked(true);
        return res.data.data;
      } else {
        throw new Error('Failed to fetch user profile');
      }
    } catch (error) {
      console.error('❌ Login process failed');
      setIsAuthenticated(false);
      setUser(null);
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      console.log('🚪 Logging out...');
      await https.post('/user/logout');
    } catch (error) {
      console.error('❌ Logout error');
    } finally {
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem('auth_token'); // Clear fallback token
      setAuthChecked(false); // إعادة تعيين للسماح بـ auth check جديد
      console.log('✅ Logout completed');
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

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
