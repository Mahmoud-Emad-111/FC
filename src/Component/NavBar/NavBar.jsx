import React, { useState, useEffect } from 'react'
import { TbCashRegister } from 'react-icons/tb'
import { Link } from 'react-router-dom'
import './NavBar.css';
import { SlKey } from 'react-icons/sl'
import { FaBars, FaMoneyBillTransfer, FaRegUser } from 'react-icons/fa6';
import { FaTimes } from 'react-icons/fa';

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Close menu when clicking a link
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1><span>Free</span>Cash</h1>
          <button className="menu-toggle" onClick={toggleMenu}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        
        <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <div className="navbar-links">
            <Link to="/" onClick={closeMenu}>
              <FaMoneyBillTransfer /> <span>earn</span>
            </Link>
            <Link to="/" onClick={closeMenu}>
              <TbCashRegister /> <span>cashout</span>
            </Link>
          </div>
          
          <div className="btn_auth">
            <button className="signin-btn">
              <FaRegUser /> <span>sign in</span>
            </button>
            <button className="signup-btn">
              <SlKey /> <span>sign up</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
