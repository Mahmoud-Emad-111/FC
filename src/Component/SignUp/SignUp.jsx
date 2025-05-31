import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook, FaSteam } from 'react-icons/fa';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './SignUp.css'; // Ensure you have a CSS file for styling
export default function SignUp() {
     const [name, setName] = useState('');
     const [email, setEmail] = useState('');
     const [password, setPassword] = useState('');
     const [confirmPassword, setConfirmPassword] = useState('');
     const [showPassword, setShowPassword] = useState(false);
     const [showConfirmPassword, setShowConfirmPassword] = useState(false);

     const togglePasswordVisibility = () => {
       setShowPassword(!showPassword);
     };
     const toggleConfirmPasswordVisibility = () => {
       setShowConfirmPassword(!showConfirmPassword);
     };

     const handleSubmit = (e) => {
       e.preventDefault();
       // يمكنك إضافة تحقق من تطابق كلمة المرور هنا
       if (password !== confirmPassword) {
         alert("Passwords do not match!");
         return;
       }
       console.log('Sign up attempt with:', { name, email, password });
       // Add authentication logic here
       localStorage.setItem('isLogin', true);
       window.location.href = '/Profile';
     };

  return (
    <div className='SignUp'>
         <div className="signin-container">
              <h1 className="title">Sign Up</h1>
       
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
                      <FiUser />
                    </div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      required
                      className="input"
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
                </div>
                <div className="input-group">
                  <div className="input-wrapper">
                    <div className="input-icon">
                      <FiLock />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm Password"
                      required
                      className="input"
                    />
                    <div 
                      className="password-toggle"
                      onClick={toggleConfirmPasswordVisibility}
                    >
                      {showConfirmPassword ?  <FiEye /> :  <FiEyeOff />}
                    </div>
                  </div>
                </div>
                
                <button type="submit" className="signin-button">
                  Sign Up
                </button>
              </form>
              
              {/* Sign Up Link */}
              {/* <div className="signup-link">
                Got an account? <Link to="/signup">Login</Link>
              </div>
               */}
              {/* Terms and Privacy */}
              <div className="terms-privacy">
                By signing in, you agree to our{' '}
                <Link to="/terms">Terms of Service</Link>{' '}
                and{' '}
                <Link to="/privacy">Privacy Policy</Link>
              </div>
            </div>
    </div>
  )
}
