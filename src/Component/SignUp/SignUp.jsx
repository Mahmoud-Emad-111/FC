import React, { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiX, FiGift } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './SignUp.css';
import https from '../https';
import { SiSteam } from 'react-icons/si';

export default function SignUp({ toggleSignUp }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    referralCode: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    hasNumber: false,
    hasCapital: false,
    hasSmall: false
  });

  // OTP States
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [otp, setOtp] = useState('');


  // Add overflow hidden to body when component mounts
  useEffect(() => {
    document.body.style.overflowX = 'hidden';

    // Cleanup: remove overflow hidden when component unmounts
    // return () => {
    //   document.body.style.overflow = 'unset';
    // };
  }, []);

  const validatePassword = (password) => {
    return {
      minLength: password.length >= 8,
      hasNumber: /\d/.test(password),
      hasCapital: /[A-Z]/.test(password),
      hasSmall: /[a-z]/.test(password)
    };
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setError('');
    
    // إذا كان الـ field هو password، نحدث الـ validation
    if (name === 'password') {
      setPasswordValidation(validatePassword(value));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    setLoading(true);

    if (!isOtpStep) {
        // Registration Step
        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match!');
            setLoading(false);
            return;
        }

        try {
            // Check for invite code in localStorage
            const inviteCode = localStorage.getItem('invite_code');
            // Try to detect country code from browser locale (e.g. en-US -> US)
            const locale = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language : null;
            const detectedCountry = locale && locale.includes('-') ? locale.split('-')[1] : null;
            const payload = {
                name: form.name,
                email: form.email,
                password: form.password,
                password_confirmation: form.confirmPassword
            };
            if (detectedCountry) payload.country_code = detectedCountry;
            if (inviteCode) payload.invite_code = inviteCode;

            const response = await https.post('/user/Register', payload);

            if (response.data.status === 'success' || response.data.status === 'pending_otp') {
                if (response.data.requires_otp) {
                    setIsOtpStep(true);
                    setError(''); // Clear any errors
                } else {
                    // Fallback for old flow (if backend reverts)
                    if (inviteCode) localStorage.removeItem('invite_code');
                    if (response.data.token) {
                        localStorage.setItem('auth_token', response.data.token);
                    }
                    window.location.href = '/Profile';
                }
            } else {
                setError(response.data.message || 'Registration failed');
            }
        } catch (error) {
            if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else if (error.response?.data?.errors) {
                // Handle validation errors
                const errors = error.response.data.errors;
                const firstError = Object.values(errors)[0];
                setError(Array.isArray(firstError) ? firstError[0] : firstError);
            } else if (error.response?.status === 422) {
                setError('Invalid input data');
            } else {
                setError('An error occurred, please try again');
            }
        } finally {
            setLoading(false);
        }
    } else {
        // OTP Verification Step
        try {
            const response = await https.post('/user/verify-otp', {
                email: form.email,
                otp: otp
            });

            if (response.data.status === 'success') {
                 const inviteCode = localStorage.getItem('invite_code');
                 if (inviteCode) localStorage.removeItem('invite_code');

                 if (response.data.token) {
                    localStorage.setItem('auth_token', response.data.token);
                    window.location.href = '/Profile';
                 }
            } else {
                setError(response.data.message || 'Invalid OTP');
            }
        } catch (error) {
             if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else {
                setError('Verification failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    }
  };

  const handleGoogleLogin = () => {
    const locale = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language : null;
    const detectedCountry = locale && locale.includes('-') ? locale.split('-')[1] : null;
    const url = new URL("https://api.dumbucks.com/api/auth/google/redirect");
    if (detectedCountry) url.searchParams.set('country_code', detectedCountry);
    window.location.href = url.toString();
  };

  const handleFacebookLogin = () => {
    const locale = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language : null;
    const detectedCountry = locale && locale.includes('-') ? locale.split('-')[1] : null;
    const url = new URL("https://api.dumbucks.com/api/auth/facebook/redirect");
    if (detectedCountry) url.searchParams.set('country_code', detectedCountry);
    window.location.href = url.toString();
  };

  return (
    <div className="SignUp">
      <div className="signin-container">
        <button className="close-button" onClick={toggleSignUp}>
          <FiX />
        </button>
        
        <h1 className="title">{isOtpStep ? 'Verify Email' : 'Sign Up'}</h1>

        {!isOtpStep && (
        <>
            {/* Social Sign In Buttons */}
            <div className="social-buttons">
                <button className="social-button google-button" onClick={handleGoogleLogin}>
                    <FcGoogle />
                    <span>Sign in with Google</span>
                    </button>

        <button className="social-button steam-button" style={{backgroundColor:'#2c2d42ff',color:'white', border:'1px solid #4b5563' }}>
                <SiSteam />
                <span>Sign in with Steam</span>
            </button>
            
            {/* <button className="social-button facebook-button" type="button" onClick={handleFacebookLogin}>
                <FaFacebook />
                <span>Sign in with Facebook</span>
            </button> */}
            </div>

            <div className="divider">
            <span>OR</span>
            </div>
        </>
        )}

        <form onSubmit={handleSubmit} className="signin-form" autoComplete="off">
          {!isOtpStep ? (
              <>
                <div className="input-group">
                    <div className="input-wrapper">
                    <div className="input-icon">
                        <FiUser />
                    </div>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Name"
                        required
                        className="input"
                        autoComplete="username"
                    />
                    </div>
                </div>
                <div className="input-group">
                    <div className="input-wrapper">
                    <div className="input-icon">
                        <FiMail />
                    </div>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email address"
                        required
                        className="input"
                        autoComplete="email"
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
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Password"
                        required
                        className="input"
                        autoComplete="new-password"
                    />
                    <div
                        className="password-toggle"
                        onClick={() => setShowPassword(v => !v)}
                        tabIndex={0}
                        role="button"
                        aria-label="Toggle password visibility"
                    >
                        {showPassword ? <FiEye /> : <FiEyeOff />}
                    </div>
                    </div>
                    
                    {/* Password Validation */}
                    {form.password && (
                    <div className="password-validation">
                        <div className={`validation-item ${passwordValidation.minLength ? 'valid' : 'invalid'}`}>
                        <span className="validation-icon">{passwordValidation.minLength ? '✓' : '○'}</span>
                        Must have at least 8 characters
                        </div>
                        <div className={`validation-item ${passwordValidation.hasNumber ? 'valid' : 'invalid'}`}>
                        <span className="validation-icon">{passwordValidation.hasNumber ? '✓' : '○'}</span>
                        Must have at least 1 number
                        </div>
                        <div className={`validation-item ${passwordValidation.hasCapital ? 'valid' : 'invalid'}`}>
                        <span className="validation-icon">{passwordValidation.hasCapital ? '✓' : '○'}</span>
                        Must have at least 1 capital letter
                        </div>
                        <div className={`validation-item ${passwordValidation.hasSmall ? 'valid' : 'invalid'}`}>
                        <span className="validation-icon">{passwordValidation.hasSmall ? '✓' : '○'}</span>
                        Must have at least 1 small case letter
                        </div>
                    </div>
                    )}
                </div>
                <div className="input-group">
                    <div className="input-wrapper">
                    <div className="input-icon">
                        <FiLock />
                    </div>
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm Password"
                        required
                        className="input"
                        autoComplete="new-password"
                    />
                    <div
                        className="password-toggle"
                        onClick={() => setShowConfirmPassword(v => !v)}
                        tabIndex={0}
                        role="button"
                        aria-label="Toggle confirm password visibility"
                    >
                        {showConfirmPassword ? <FiEye /> : <FiEyeOff />}
                    </div>
                    </div>
                </div>
              </>
          ) : (
            <div className="input-group">
                <p style={{color: '#9ca3af', marginBottom: '1rem', textAlign: 'center'}}>
                    We sent a verification code to <strong>{form.email}</strong>
                </p>
                <div className="input-wrapper">
                    <div className="input-icon">
                        <FiLock />
                    </div>
                    <input
                        type="text"
                        name="otp"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="Enter OTP Code"
                        required
                        className="input"
                        autoComplete="one-time-code"
                        maxLength={6}
                        style={{letterSpacing: '0.2rem', textAlign: 'center', fontSize: '1.2rem'}}
                    />
                </div>
            </div>
          )}
          
          {error && <div className="form-error">{error}</div>}
          <button type="submit" className="signin-button" disabled={loading}>
            {loading ? 'Processing...' : (isOtpStep ? 'Verify OTP' : 'Sign Up')}
          </button>
        </form>

        {/* <div className="signup-link">
          Got an account? <Link to="/signup">Login</Link>
        </div> */}

        {!isOtpStep && (
            <div className="terms-privacy">
            By signing in, you agree to our{' '}
            <Link to="/terms">Terms of Service</Link> and{' '}
            <Link to="/privacy">Privacy Policy</Link>
            </div>
        )}
      </div>
    </div>
  )
}
