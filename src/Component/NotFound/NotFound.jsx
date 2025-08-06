import React from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import { FaHome, FaSearch, FaExclamationTriangle } from 'react-icons/fa';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found">
      <NavBar />
      
      <section className="not-found-content">
        <div className="container">
          <div className="not-found-inner">
            <div className="error-animation">
              <div className="error-number">4</div>
              <div className="error-icon">
                <FaExclamationTriangle />
              </div>
              <div className="error-number">4</div>
            </div>
            
            <h1>Oops! Page Not Found</h1>
            <p>The page you're looking for doesn't exist or has been moved.</p>
            
            <div className="not-found-actions">
              <Link to="/" className="home-btn">
                <FaHome /> Go Home
              </Link>
              <Link to="/offers" className="offers-btn">
                <FaSearch /> Browse Offers
              </Link>
            </div>
            
            <div className="helpful-links">
              <h3>Maybe you're looking for:</h3>
              <div className="links-grid">
                <Link to="/offers">Available Offers</Link>
                <Link to="/my-offers">My Offers</Link>
                <Link to="/profile">My Profile</Link>
                <Link to="/cashout">Cashout</Link>
                <Link to="/contact">Contact Support</Link>
                <Link to="/about-us">About Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}