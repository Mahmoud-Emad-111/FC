import axios from "axios";
import { loadingManager } from "../utils/loadingManager";

// Global modal handler
let globalModalHandler = null;

// Function to set modal handler
export const setGlobalModalHandler = (handler) => {
  console.log('setGlobalModalHandler called with:', typeof handler);
  globalModalHandler = handler;
  console.log('Modal handler set. Current type:', typeof globalModalHandler);
};

const https = axios.create({
  // baseURL: process.env.REACT_APP_API_URL,
  // baseURL: 'http://127.0.0.1:8000/api',
  baseURL: 'https://api.dumbucks.com/api',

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
    loadingManager.show(); // Show loader on request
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
    loadingManager.hide(); // Hide loader on request error
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor للتعامل مع 401 errors
https.interceptors.response.use(
  response => {
    loadingManager.hide(); // Hide loader on successful response
    return response;
  },
  async (error) => {
    loadingManager.hide(); // Hide loader on response error
    console.log('HTTP Error:', error.response?.status, error.response?.data);

    if (error.response?.status === 403) {
      console.log('🚫 403 Forbidden - Account status issue');
      
      const errorData = error.response.data;
      const errorType = errorData?.error_type;
      
      console.log('Error type:', errorType);
      console.log('globalModalHandler available:', typeof globalModalHandler);

      if (errorType === 'account_blocked') {
        if (globalModalHandler && typeof globalModalHandler === 'function') {
          console.log('Showing blocked modal via globalModalHandler');
          globalModalHandler({
            type: 'blocked',
            title: 'Your account has been blocked.',
            message: 'If you dont know the reason, please contact support.',
            onClose: () => {
              localStorage.removeItem('user');
              window.location.href = '/';
            }
          });
        } else {
          console.log('globalModalHandler is not a function:', typeof globalModalHandler);
        }
      } else if (errorType === 'account_pending') {
        if (globalModalHandler && typeof globalModalHandler === 'function') {
          console.log('Showing pending modal via globalModalHandler');
          globalModalHandler({
            type: 'pending',
            title: 'The account has been temporarily disabled.',
            message: 'If you dont know the reason, please contact support.',
            onClose: () => {
              console.log('Pending modal closed');
            }
          });
        } else {
          console.log('globalModalHandler is not a function:', typeof globalModalHandler);
        }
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
