import React, { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import { FiMail, FiLock, FiEye, FiEyeOff, FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './SignIn.css';
import https from '../https';

export default function SignIn({ toggleSignIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


  // Add overflow hidden to body when component mounts
  useEffect(() => {
    document.body.style.overflowX = 'hidden';

    // Check for OAuth errors in URL
    const urlParams = new URLSearchParams(window.location.search);
    const error = urlParams.get('error');
    if (error) {
      if (error === 'google_auth_failed') {
        setError('فشل تسجيل الدخول عبر Google، حاول مرة أخرى');
      } else if (error === 'facebook_auth_failed') {
        setError('فشل تسجيل الدخول عبر Facebook، حاول مرة أخرى');
      } else if (error === 'oauth_failed') {
        setError('فشل تسجيل الدخول، حاول مرة أخرى');
      }
      // Clear URL parameters
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    // Cleanup: remove overflow hidden when component unmounts
    // return () => {
    //   document.body.style.overflow = 'unset';
    // };
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };


  
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    console.log('🔐 Attempting login...');

    https.post('/user/Login', {
      email: email.trim(),
      password: password
    })
    .then(response => {
      console.log('✅ Login response:', response.data);

      if (response.data.status === 'error') {
        setError(response.data.message);
      } else if (response.data.status === 'success') {
        console.log('🎉 Login successful!');

        // حفظ التوكن والبيانات
        if (response.data.data?.token) {
          localStorage.setItem('user', response.data.data.token);
          localStorage.setItem('isLogin', 'true');

          // مسح أي أخطاء سابقة
          setError('');
          console.log('🚀 Login successful, navigating...');

          // استخدام window.location بدلاً من navigate لتجنب reload
          window.location.href = '/Earn';
        } else {
          setError('لم يتم استلام التوكن من السيرفر');
        }
      } else {
        setError('استجابة غير متوقعة من السيرفر');
      }
    })
    .catch(error => {
      console.error('❌ Login failed:', error);

      // معالجة مفصلة للأخطاء
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.response?.data?.errors) {
        // Handle validation errors
        const errors = error.response.data.errors;
        const firstError = Object.values(errors)[0];
        setError(Array.isArray(firstError) ? firstError[0] : firstError);
      } else if (error.response?.status === 422) {
        setError('بيانات الدخول غير صحيحة');
      } else if (error.response?.status === 401) {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      } else if (error.response?.status >= 500) {
        setError('خطأ في السيرفر، حاول مرة أخرى');
      } else if (error.code === 'NETWORK_ERROR') {
        setError('مشكلة في الاتصال بالإنترنت');
      } else {
        setError('حصل خطأ غير متوقع، حاول مرة أخرى');
      }
    });
  };

  const handleGoogleLogin = () => {
    window.location.href = "https://api.dumbucks.com/api/auth/google/redirect";
  };

  const handleFacebookLogin = () => {
    window.location.href = "https://api.dumbucks.com/api/auth/facebook/redirect";
  };

  return (
    <div className="SignIn">
      <div className="signin-container">
        <button className="close-button" onClick={toggleSignIn}>
          <FiX />
        </button>
        
        <h1 className="title">Sign in</h1>
 
        {/* Social Sign In Buttons */}
        <div className="social-buttons">
          <button className="social-button google-button" onClick={handleGoogleLogin}>
            <FcGoogle />
            <span>Sign in with Google</span>
          </button>
          
          <button className="social-button facebook-button" onClick={handleFacebookLogin}>
            <FaFacebook />
            <span>Sign in with Facebook</span>
          </button>
          
          
        </div>
        
        {/* Divider */}
        <div className="divider">
          <span>OR</span>
        </div>
        
        {/* Email/Password Form */}
        <form onSubmit={handleSubmit} className="signin-form">
          <div className="input-group">
            <div className="input-wrapper">
              <div className="input-icon">
                <FiMail />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="input"
              />
            </div>
          </div>
          
          <div className="input-group">
            <div className="input-wrapper">
              <div className="input-icon">
                <FiLock />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="input"
              />
              <div 
                className="password-toggle"
                onClick={togglePasswordVisibility}
              >
                {showPassword ?  <FiEye /> :  <FiEyeOff />}
              </div>
            </div>
            <div className="forgot-password">
              <Link to="/forgot-password">Forgot your password?</Link>
            </div>
          </div>
          {          error && <div className="error-message">{error}</div>}
          <button type="submit" className="signin-button">
            Sign In
          </button>
        </form>
        
        {/* Sign Up Link
        <div className="signup-link">
          No account? <Link to="/signup">Sign up</Link>
        </div> */}
        
        {/* Terms and Privacy */}
        <div className="terms-privacy">
          By signing in, you agree to our{' '}
          <Link to="/terms">Terms of Service</Link>{' '}
          and{' '}
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}


