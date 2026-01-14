import axios from "axios";
import { loadingManager } from "../utils/loadingManager";

// Global modal handler
let globalModalHandler = null;

// Function to set modal handler
export const setGlobalModalHandler = (handler) => {
  console.log('setGlobalModalHandler called with:', typeof handler);
  globalModalHandler = handler;
  console.log('Modal handler set. Current type:', typeof globalModalHandler);
  // If a pending modal payload was stored before handler registration, show it now
  try {
    const stored = sessionStorage.getItem('pending_modal_payload');
    if (stored) {
      const payload = JSON.parse(stored);
      if (globalModalHandler && typeof globalModalHandler === 'function') {
        globalModalHandler({
          ...payload,
          onClose: () => {
            try { sessionStorage.removeItem('pending_modal_payload'); } catch (e){}
            if (payload.onClose) payload.onClose();
          }
        });
      }
    }
  } catch (e) {
    console.error('Error showing stored pending modal payload', e);
  }
};

// Programmatic show: attempt to show modal via handler or persist payload
export const showGlobalModal = (opts) => {
  try {
    if (globalModalHandler && typeof globalModalHandler === 'function') {
      globalModalHandler(opts);
    } else {
      // fallback: store payload so it will be shown once handler registers
      sessionStorage.setItem('pending_modal_payload', JSON.stringify(opts));
    }
  } catch (e) {
    console.error('showGlobalModal error', e);
  }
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

    try {
      const data = response?.data;
      const accountStatus = data?.account_status;
      const suspendedReason = data?.suspended_reason;

      // Case 1: backend returns structured account_status (preferred)
      if (data && accountStatus && accountStatus === 'pending') {
        const payload = {
          type: 'pending',
          title: 'Account Suspended',
          message: suspendedReason || 'Your account has been temporarily disabled due to country change or offer availability. Please contact support.'
        };
        if (globalModalHandler && typeof globalModalHandler === 'function') {
          globalModalHandler({ ...payload, onClose: () => { console.log('Pending modal closed by user'); } });
        } else {
          try { sessionStorage.setItem('pending_modal_payload', JSON.stringify(payload)); console.log('Saved pending modal payload to sessionStorage'); } catch (e) { console.error('Failed to save pending modal payload', e); }
        }
      }

      // Case 2: Some endpoints return a 200 with { status: 'error', error_type: 'account_pending' }
      if (data && (data.status === 'error' || data.status === 'failed') && data.error_type === 'account_pending') {
        const payload = {
          type: 'pending',
          title: 'Account Pending',
          message: data.message || 'Your account is pending approval. Please wait for admin approval.'
        };
        if (globalModalHandler && typeof globalModalHandler === 'function') {
          globalModalHandler({ ...payload, onClose: () => { console.log('Pending modal closed by user'); } });
        } else {
          try { sessionStorage.setItem('pending_modal_payload', JSON.stringify(payload)); console.log('Saved pending modal payload to sessionStorage (from error-type)'); } catch (e) { console.error('Failed to save pending modal payload', e); }
        }
      }
    } catch (e) {
      console.error('Error handling account_status in response interceptor', e);
    }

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
            title: "Your account activity shows a recent country change.For security reasons — to prevent fraud, protect our partners, and ensure offer compliance,  your action/rewards are temporarily pending.",
            message: 'Please confirm your location to resume normal activity.',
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
  // 1. Try LocalStorage (Panic Backup for Localhost/Cross-Domain)
  const localToken = localStorage.getItem('auth_token');
  if (localToken) {
    console.log('🍪 Found auth_token in localStorage');
    return localToken;
  }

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
