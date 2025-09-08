import React, { useState, useEffect } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import https from '../https';
import SEOHead from '../../components/SEO/SEOHead';
import { seoConfig } from '../../components/SEO/seoConfig';
import { useAuth } from '../../contexts/AuthContext';
import "./SingnUpHero.css";
import { FcGoogle } from "react-icons/fc";

export default function SignUpHero({ toggleSignUp }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const { login } = useAuth();

  useEffect(() => {
    document.body.style.overflowX = 'hidden';
    // Cleanup
    // return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleGoogleLogin = () => {
    window.location.href = "https://api.dumbucks.com/api/auth/google/redirect";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await https.post('/user/Login', {
        name: name.trim(),
        email: email.trim(),
        password: password
      });

      if (response.data.status === 'success') {
        // تسجيل الدخول تلقائياً بعد التسجيل
        setTimeout(async () => {
          try {
            await login(true);
            window.location.href = '/Profile';
          } catch (error) {
            window.location.href = '/Profile';
          }
        }, 300);
      } else {
        setError(response.data.message || 'Registration failed');
      }
    } catch (error) {
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        const firstError = Object.values(errors)[0];
        setError(Array.isArray(firstError) ? firstError[0] : firstError);
      } else if (error.response?.status === 422) {
        setError('Invalid registration data');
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

  return (
   <div className="SingnUpHero ">
     <div className='container cart_dark'>
      <h1 className='title'>Sign Up for Free</h1>

      <form onSubmit={handleSubmit}>
        <div className='inputWrapper'>
          <span className='inputIcon'>
            <FiMail />
          </span>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            autocomplete="email"
            onChange={(e) => {
              setEmail(e.target.value);
              if (!showPasswordInput) setShowPasswordInput(true);
            }}
            onFocus={() => setShowPasswordInput(true)}
            required
            className='input'
          />
        </div>
            {/* حقل الباسورد مع حركة سلسة */}
            <div
              className={`input-wrapper password-animated${showPasswordInput ? ' show' : ''}`}
            >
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
                autocomplete="current-password"
              />
              <div 
                className="password-toggle"
                onClick={togglePasswordVisibility}
              >
                {showPassword ?  <FiEye /> :  <FiEyeOff />}
              </div>
            </div>
            <br />
            <br />
            {error && <div className="error-message">{error}</div>}
        <button type="submit" className='primaryButton'>
          Start earning now
        </button>
      </form>

      <div className='divider'>
        <span>OR</span>
      </div>

      <button className='googleButton' onClick={handleGoogleLogin}>
        <FcGoogle  />
        Sign Up with Google
      </button>

      {/* <button className='facebookButton'>
        <FaFacebook />
        Sign Up with Facebook
      </button> */}

      <div className='counter'>
        <span>58588+ sign ups in the past 24 hours</span>
      </div>
    </div>
   </div>
  )
}
