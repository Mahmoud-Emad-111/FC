import axios from "axios";

const https = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://api.dumbucks.com/api',
  withCredentials: true,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor
https.interceptors.request.use(
  (config) => {
    const token = getTokenFromCookies();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request details for debugging
    console.log('🚀 Making request:', {
      url: config.url,
      method: config.method,
      hasToken: !!token,
      withCredentials: config.withCredentials
    });

    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor للتعامل مع 401 errors
https.interceptors.response.use(
  (response) => {
    console.log('✅ Response received:', {
      status: response.status,
      url: response.config.url?.split('/').pop(),
      hasData: !!response.data,
      setCookie: response.headers['set-cookie'] || 'none'
    });

    // Log cookies after login/register
    if (response.config.url?.includes('Login') || response.config.url?.includes('Register')) {
      // تحقق من Set-Cookie header
      const setCookieHeader = response.headers['set-cookie'];
      if (setCookieHeader) {
        console.log('🍪 Set-Cookie header found:', setCookieHeader);

        // محاولة استخراج التوكن من header
        const authTokenMatch = setCookieHeader.toString().match(/auth_token=([^;]+)/);
        if (authTokenMatch) {
          const token = authTokenMatch[1];
          console.log('🍪 Manually setting cookie:', token.substring(0, 20) + '...');

          // حفظ الـ cookie يدوياً كـ fallback
          document.cookie = `auth_token=${token}; path=/; SameSite=Lax`;
        }
      }

      setTimeout(() => {
        console.log('🍪 Cookies after login/register:', document.cookie);
      }, 100);
    }

    return response;
  },
  async (error) => {
    console.error('❌ Response error:', {
      status: error.response?.status,
      message: error.response?.data?.message,
      url: error.config?.url?.split('/').pop()
    });

    // Handle 401 Unauthorized - منع multiple redirects
    if (error.response?.status === 401) {
      console.log('🔓 401 Unauthorized - session expired');

      // لا redirect إذا كنا في صفحات عامة
      const publicPages = ['/signin', '/signup', '/', '/home'];
      const currentPath = window.location.pathname;

      if (!publicPages.includes(currentPath) && !window.isRedirecting) {
        window.isRedirecting = true;
        console.log('🏠 Redirecting to home');

        setTimeout(() => {
          window.location.href = '/';
        }, 100);

        // إعادة تعيين بعد ثانيتين
        setTimeout(() => {
          window.isRedirecting = false;
        }, 2000);
      }
    }
    return Promise.reject(error);
  }
);

const getTokenFromCookies = () => {
  console.log('🍪 All cookies:', document.cookie);

  if (!document.cookie) {
    console.log('🍪 No cookies found at all');
    return null;
  }

  const cookies = document.cookie.split(';');
  console.log('🍪 Parsed cookies:', cookies);

  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    console.log('🍪 Checking cookie:', { name, value: value ? 'exists' : 'empty' });

    if (name === 'auth_token' && value) {
      console.log('🍪 Found auth_token in cookies');
      try {
        return decodeURIComponent(value);
      } catch (e) {
        console.error('🍪 Error decoding cookie:', e);
        return value; // fallback to raw value
      }
    }
  }

  console.log('🍪 No auth_token found in cookies');
  return null;
};

export default https;
