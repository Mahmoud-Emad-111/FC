import React, { useState, useEffect } from 'react';
import { FcGoogle, FcSteam } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import { FiMail, FiLock, FiEye, FiEyeOff, FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './SignIn.css';
import https from '../https';
import SEOHead from '../../components/SEO/SEOHead';
import { seoConfig } from '../../components/SEO/seoConfig';
import { useAuth } from '../../contexts/AuthContext';
import { SiSteam } from 'react-icons/si';

export default function SignIn({ toggleSignIn }) {
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [showPassword, setShowPassword] = useState(false);
   const [error, setError] = useState('');
   const [loading, setLoading] = useState(false);
   const [showForgotPassword, setShowForgotPassword] = useState(false);
   const [forgotEmail, setForgotEmail] = useState('');
   const [forgotLoading, setForgotLoading] = useState(false);
   const [forgotMessage, setForgotMessage] = useState('');
   const [showOtpVerification, setShowOtpVerification] = useState(false);
   const [otp, setOtp] = useState('');
   const [otpLoading, setOtpLoading] = useState(false);
   const [showNewPassword, setShowNewPassword] = useState(false);
   const [newPassword, setNewPassword] = useState('');
   const [confirmPassword, setConfirmPassword] = useState('');
   const [resetLoading, setResetLoading] = useState(false);
   const { login } = useAuth();


  // Add overflow hidden to body when component mounts
  useEffect(() => {
    document.body.style.overflowX = 'hidden';

    // OAuth errors are handled in Home component

    // Cleanup: remove overflow hidden when component unmounts
    // return () => {
    //   document.body.style.overflow = 'unset';
    // };
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };


  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    setLoading(true);

    try {
      console.log('🔐 Attempting login...');

      const response = await https.post('/user/Login', {
        email: email.trim(),
        password: password
      });

      console.log('✅ Login response:', response.data);

      if (response.data.status === 'success') {
        console.log('🎉 Login successful!');

        // Save token as fallback for cookies
        if (response.data.token) {
            localStorage.setItem('auth_token', response.data.token);
        }

        // انتظار حفظ الكوكيز ثم تحديث الـ auth context
        setTimeout(async () => {
          try {
            await login(true); // انتظار الكوكيز
            window.location.href = '/Profile';
          } catch (error) {
            console.error('❌ Failed to update auth context after login');
            // إعادة توجيه حتى لو فشل تحديث الـ context
            window.location.href = '/';
          }
        }, 300);

      } else {
        setError(response.data.message || 'Login failed');
      }
    } catch (error) {
      console.error('❌ Login failed:', error);

      // Handle detailed errors
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.response?.data?.errors) {
        // Handle validation errors
        const errors = error.response.data.errors;
        const firstError = Object.values(errors)[0];
        setError(Array.isArray(firstError) ? firstError[0] : firstError);
      } else if (error.response?.status === 422) {
        setError('Invalid login credentials');
      } else if (error.response?.status === 401) {
        setError('Email or password is incorrect');
      } else if (error.response?.status >= 500) {
        setError('Server error, please try again');
      } else if (error.code === 'NETWORK_ERROR') {
        setError('Network connection problem');
      } else {
        setError('An unexpected error occurred, please try again');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "https://api.dumbucks.com/api/auth/google/redirect";
  };

  const handleFacebookLogin = () => {
    window.location.href = "https://api.dumbucks.com/api/auth/facebook/redirect";
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setForgotMessage('');
    setForgotLoading(true);

    try {
      const response = await https.post('/user/forgot-password', {
        email: forgotEmail.trim()
      });

      if (response.data.status === 'success') {
        setForgotMessage('OTP code sent to your email successfully!');
        setTimeout(() => {
          setShowForgotPassword(false);
          setShowOtpVerification(true);
          setForgotMessage('');
        }, 2000);
      } else {
        setForgotMessage(response.data.message || 'Failed to send OTP code');
      }
    } catch (error) {
      console.error('Forgot password failed:', error);
      if (error.response?.data?.message) {
        setForgotMessage(error.response.data.message);
      } else {
        setForgotMessage('An error occurred. Please try again.');
      }
    } finally {
      setForgotLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setForgotMessage('');
    setOtpLoading(true);

    try {
      const response = await https.post('/user/verify-otp', {
        email: forgotEmail.trim(),
        otp: otp.trim()
      });

      if (response.data.status === 'success') {
        // Save token if returned verifyOtp (it returns token)
        if (response.data.token) {
            localStorage.setItem('auth_token', response.data.token);
        }
        setShowOtpVerification(false);
        setShowNewPassword(true);
        setForgotMessage('');
      } else {
        setForgotMessage(response.data.message || 'Invalid OTP code');
      }
    } catch (error) {
      console.error('OTP verification failed:', error);
      if (error.response?.data?.message) {
        setForgotMessage(error.response.data.message);
      } else {
        setForgotMessage('An error occurred. Please try again.');
      }
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setForgotMessage('');

    if (newPassword !== confirmPassword) {
      setForgotMessage('Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setForgotMessage('Password must be at least 6 characters long');
      return;
    }

    setResetLoading(true);

    try {
      const response = await https.post('/user/reset-password', {
        email: forgotEmail.trim(),
        otp: otp.trim(),
        password: newPassword,
        password_confirmation: confirmPassword
      });

      if (response.data.status === 'success') {
        setForgotMessage('Password reset successfully! You can now sign in with your new password.');
        setTimeout(() => {
          // Reset all states and go back to login
          setShowNewPassword(false);
          setShowOtpVerification(false);
          setShowForgotPassword(false);
          setForgotEmail('');
          setOtp('');
          setNewPassword('');
          setConfirmPassword('');
          setForgotMessage('');
        }, 3000);
      } else {
        setForgotMessage(response.data.message || 'Failed to reset password');
      }
    } catch (error) {
      console.error('Password reset failed:', error);
      if (error.response?.data?.message) {
        setForgotMessage(error.response.data.message);
      } else {
        setForgotMessage('An error occurred. Please try again.');
      }
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="SignIn">
      <SEOHead {...seoConfig.login} />
      <div className="signin-container">
        <button className="close-button" onClick={toggleSignIn}>
          <FiX />
        </button>
        
        <h1 className="title">
          {showForgotPassword ? 'Forgot Password' :
           showOtpVerification ? 'Verify OTP Code' :
           showNewPassword ? 'Reset Password' : 'Sign in'}
        </h1>
 
        {/* Social Sign In Buttons */}
        <div className="social-buttons">
          <button className="social-button google-button" onClick={handleGoogleLogin}>
            <FcGoogle />
            <span>Sign in with Google</span>
          </button>
          <button className="social-button steam-button" >
            <SiSteam />
            <span>Sign in with Steam</span>
          </button>
          
          {/* <button className="social-button facebook-button" onClick={handleFacebookLogin}>
            <FaFacebook />
            <span>Sign in with Facebook</span>
          </button>
           */}
          
        </div>
        
        {/* Divider */}
        <div className="divider">
          <span>OR</span>
        </div>
        
        {/* Conditional Form Rendering */}
        {showForgotPassword ? (
          /* Forgot Password Form */
          <form onSubmit={handleForgotPassword} className="signin-form">
            <div className="input-group">
              <div className="input-wrapper">
                <div className="input-icon">
                  <FiMail />
                </div>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="input"
                />
              </div>
            </div>
            {forgotMessage && (
              <div className={`message ${forgotMessage.includes('successfully') ? 'success-message' : 'error-message'}`}>
                {forgotMessage}
              </div>
            )}
            <button type="submit" className="signin-button" disabled={forgotLoading}>
              {forgotLoading ? 'Sending...' : 'Send OTP Code'}
            </button>
            <div className="back-to-login">
              <button
                type="button"
                className="back-button"
                onClick={() => {
                  setShowForgotPassword(false);
                  setForgotMessage('');
                  setForgotEmail('');
                }}
              >
                Back to Sign In
              </button>
            </div>
          </form>
        ) : showOtpVerification ? (
          /* OTP Verification Form */
          <form onSubmit={handleVerifyOtp} className="signin-form">
            <div className="input-group">
              <div className="input-wrapper">
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP code"
                  required
                  className="input otp-input"
                  maxLength="6"
                />
              </div>
            </div>
            <p className="otp-instruction">Enter the 6-digit code sent to {forgotEmail}</p>
            {forgotMessage && (
              <div className={`message ${forgotMessage.includes('successfully') ? 'success-message' : 'error-message'}`}>
                {forgotMessage}
              </div>
            )}
            <button type="submit" className="signin-button" disabled={otpLoading || otp.length !== 6}>
              {otpLoading ? 'Verifying...' : 'Verify OTP'}
            </button>
            <div className="back-to-login">
              <button
                type="button"
                className="back-button"
                onClick={() => {
                  setShowOtpVerification(false);
                  setShowForgotPassword(true);
                  setForgotMessage('');
                  setOtp('');
                }}
              >
                Back to Email
              </button>
            </div>
          </form>
        ) : showNewPassword ? (
          /* New Password Form */
          <form onSubmit={handleResetPassword} className="signin-form">
            <div className="input-group">
              <div className="input-wrapper">
                <div className="input-icon">
                  <FiLock />
                </div>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password"
                  required
                  className="input"
                  minLength="6"
                />
              </div>
            </div>

            <div className="input-group">
              <div className="input-wrapper">
                <div className="input-icon">
                  <FiLock />
                </div>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                  className="input"
                  minLength="6"
                />
              </div>
            </div>

            {forgotMessage && (
              <div className={`message ${forgotMessage.includes('successfully') ? 'success-message' : 'error-message'}`}>
                {forgotMessage}
              </div>
            )}

            <button type="submit" className="signin-button" disabled={resetLoading}>
              {resetLoading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        ) : (
          /* Sign In Form */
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
                <button
                  type="button"
                  className="forgot-password-button"
                  onClick={() => setShowForgotPassword(true)}
                >
                  Forgot your password?
                </button>
              </div>
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="signin-button" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        )}
        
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


