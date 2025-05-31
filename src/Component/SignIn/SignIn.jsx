import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook, FaSteam } from 'react-icons/fa';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './SignIn.css';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sign in attempt with:', { email, password });
    // Add authentication logic here
        localStorage.setItem('isLogin', true);
        window.location.href = '/Profile';
  };

  return (
    <div className="SignIn">
      <div className="signin-container">
        <h1 className="title">Sign in</h1>
 
        {/* Social Sign In Buttons */}
        <div className="social-buttons">
          <button className="social-button google-button">
            <FcGoogle />
            <span>Sign in with Google</span>
          </button>
          
          <button className="social-button facebook-button">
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
          
          <button type="submit" className="signin-button">
            Sign In
          </button>
        </form>
        
        {/* Sign Up Link */}
        <div className="signup-link">
          No account? <Link to="/signup">Sign up</Link>
        </div>
        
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
