import axios from "axios";

const https = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://127.0.0.1:8001/api',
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
      url: response.config.url,
      hasData: !!response.data
    });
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
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === 'auth_token') {
      console.log('🍪 Found auth_token in cookies');
      return decodeURIComponent(value);
    }
  }
  console.log('🍪 No auth_token found in cookies');
  return null;
};

export default https;
