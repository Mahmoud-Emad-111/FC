import React from 'react'
import { FaGoogle, FaStar, FaGlobe, FaFacebook, FaInstagram, FaDiscord, FaYoutube, FaTiktok } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Left Column */}
          <div className="footer-column">
            <div className="footer-logo">
              <h2><span>Dum</span>Bucks</h2>
            </div>
            <p className="footer-description">
              The #1 platform to earn dumbucks online. Complete offers, take surveys, and get paid instantly to your favorite payment methods.
            </p>
            <div className="app-download">
              {/* <a href="#" className="google-play-btn">
                <FaGoogle />
                <div className="btn-text">
                  <span className="small-text">GET IT ON</span>
                  <span className="large-text">Google Play</span>
                </div>
              </a> */}
            </div>
            <div className="trustpilot">
              <div className="trustpilot-text">
                <span className="trust-title">Trustpilot</span>
                <span className="trust-rating">4.8/5 based on 2,500+ reviews</span>
              </div>
              <div className="stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
            </div>
          </div>

          {/* Middle Column - Freecash */}
          <div className="footer-column">
            <h3 className="footer-title">DumBucks</h3>
            <ul className="footer-links">
              <li><Link to="/earn">Earn</Link></li>
              <li><Link to="/cashout">Cashout</Link></li>
              <li><Link to="/contest">Contest</Link></li>
              {/* <li><Link to="/signin">Sign In</Link></li>
              <li><Link to="/signup">Sign Up</Link></li> */}
              <li><Link to="/contact">Contact</Link></li>

            </ul>
          </div>

          {/* Middle Column - Resources */}
          <div className="footer-column">
            <h3 className="footer-title">Resources</h3>
            <ul className="footer-links">
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/profile">Profile</Link></li>
              <li><Link to="/my-offers">My Offers</Link></li>
              <li><Link to="/offers">All Offers</Link></li>
            </ul>
          </div>

          {/* Right Column - Business */}
          <div className="footer-column">
            <h3 className="footer-title">Business</h3>
            <ul className="footer-links">
              <li><Link to="/affiliates">Affiliates</Link></li>
              <li><Link to="/advertisers">Advertisers</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/press">Press Kit</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="copyright">
            © DumBucks 2025. All rights reserved.
          </div>
          
          <div className="legal-links">
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
          
          <div className="footer-actions">
            <div className="language-selector">
              <FaGlobe />
              <span>English</span>
            </div>
            
            <div className="social-links">
              <a href="#" aria-label="Twitter"><FaXTwitter /></a>
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Discord"><FaDiscord /></a>
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
              <a href="#" aria-label="TikTok"><FaTiktok /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
