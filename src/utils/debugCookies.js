export const debugCookieIssue = () => {
  console.group('🔍 Cookie Debug Information');
  
  console.log('📍 Current Location:', {
    hostname: window.location.hostname,
    port: window.location.port,
    protocol: window.location.protocol,
    origin: window.location.origin
  });
  
  console.log('🎯 API Target:', {
    baseURL: 'http://127.0.0.1:8000/api',
    hostname: '127.0.0.1',
    port: '8000',
    protocol: 'http:'
  });
  
  console.log('🍪 Visible Cookies:', document.cookie || 'None');
  
  console.log('⚠️ Common Issues:');
  console.log('1. Cookie domain mismatch (localhost vs 127.0.0.1)');
  console.log('2. Cookie path not matching');
  console.log('3. SameSite policy blocking');
  console.log('4. Secure flag on non-HTTPS');
  
  console.log('🔧 Solutions to try:');
  console.log('1. Use same domain for frontend and backend');
  console.log('2. Check cookie settings in backend');
  console.log('3. Verify CORS configuration');
  
  console.groupEnd();
};