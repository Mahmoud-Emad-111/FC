// Helper functions للتعامل مع الـ cookies
export const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

export const getAllCookies = () => {
  const cookies = {};
  document.cookie.split(';').forEach(cookie => {
    const [name, value] = cookie.trim().split('=');
    if (name && value) {
      cookies[name] = value;
    }
  });
  return cookies;
};

export const logCookieStatus = () => {
  console.log('🍪 Cookie Status:', {
    visibleCookies: document.cookie || 'No visible cookies',
    note: 'httpOnly cookies (like auth_token) are hidden from JavaScript but sent automatically with requests',
    hasVisibleCookies: document.cookie.length > 0,
    cookieCount: document.cookie.split(';').filter(c => c.trim()).length
  });
};
