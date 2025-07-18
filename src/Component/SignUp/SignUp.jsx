import React, { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiX } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import './SignUp.css';
import https from '../https';

export default function SignUp({ toggleSignUp }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Add overflow hidden to body when component mounts
  useEffect(() => {
    document.body.style.overflowX = 'hidden';
    
    // Cleanup: remove overflow hidden when component unmounts
    // return () => {
    //   document.body.style.overflow = 'unset';
    // };
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    https.post('/user/Register', {
      name: form.name,
      email: form.email,
      password: form.password,
      password_confirmation: form.confirmPassword
    })
    .then(response => {
      if (response.data.error) {
        setError(response.data.error);
      }
      localStorage.setItem('user', response.data.data.token);
      localStorage.setItem('isLogin', true);
      navigate('/Profile');
    })
    .catch(error => {
      console.error('Error during signup:', error);
      setError('An error occurred. Please try again.');
    });
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://154.38.164.0/api/user/google/redirect";
  };

  return (
    <div className="SignUp">
      <div className="signin-container">
        <button className="close-button" onClick={toggleSignUp}>
          <FiX />
        </button>
        
        <h1 className="title">Sign Up</h1>

        {/* Social Sign In Buttons */}
        <div className="social-buttons">
             <button className="social-button google-button" onClick={handleGoogleLogin}>
                   <FcGoogle />
                   <span>Sign in with Google</span>
                 </button>
          <button className="social-button facebook-button" type="button">
            <FaFacebook />
            <span>Sign in with Facebook</span>
          </button>
        </div>

        <div className="divider">
          <span>OR</span>
        </div>

        <form onSubmit={handleSubmit} className="signin-form" autoComplete="off">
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
          {error && <div className="form-error">{error}</div>}
          <button type="submit" className="signin-button">
            Sign Up
          </button>
        </form>

        {/* <div className="signup-link">
          Got an account? <Link to="/signup">Login</Link>
        </div> */}

        <div className="terms-privacy">
          By signing in, you agree to our{' '}
          <Link to="/terms">Terms of Service</Link> and{' '}
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </div>
  )
}
