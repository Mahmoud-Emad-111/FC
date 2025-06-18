import React, { useState, useEffect, useRef } from 'react'
import { TbCashRegister, TbFileInvoice } from 'react-icons/tb'
import { Link, useLocation } from 'react-router-dom'
import './NavBar.css';
import { SlKey } from 'react-icons/sl'
import { FaBars, FaMoneyBillTransfer, FaRegUser } from 'react-icons/fa6';
import { FaGift, FaTimes } from 'react-icons/fa';
import SignIn from '../SignIn/SignIn';
import SignUp from '../SignUp/SignUp';
import { IoGameController, IoNotificationsSharp } from 'react-icons/io5';
import { RxFileText } from 'react-icons/rx';
import { IoIosArrowDown, IoIosCloseCircleOutline, IoMdPersonAdd } from 'react-icons/io';
import { BiMoneyWithdraw } from 'react-icons/bi';

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [isLogin, setisLogin] = useState(false);

  // For mobile nav indicator
  const location = useLocation();
  const navLinksRef = useRef([]);
  const indicatorRef = useRef();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setisLogin(localStorage.getItem('isLogin'));
  }, []);

  // Mobile nav links
  const navLinks = [
    { to: "/Earn", label: "earn", icon: <FaMoneyBillTransfer /> },
    { to: "/Cashout", label: "cashout", icon: <TbCashRegister /> },
    { to: "/offers", label: "My offers", icon: <IoGameController /> },
    { to: "/Profile", label: "Rewards", icon: <FaGift /> }
  ];

  // Move indicator on active link
  useEffect(() => {
    if (!navLinksRef.current) return;
    const activeIdx = navLinks.findIndex(link => location.pathname.startsWith(link.to));
    const activeLink = navLinksRef.current[activeIdx];
    const indicator = indicatorRef.current;
    if (activeLink && indicator) {
      const { offsetLeft, offsetWidth } = activeLink;
      indicator.style.left = `${offsetLeft}px`;
      indicator.style.width = `${offsetWidth}px`;
    }
  }, [location.pathname]);

  // Menu toggles
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  const toggleSignIn = () => {
    setShowSignIn(!showSignIn);
    if (menuOpen) setMenuOpen(false);
    if (showSignUp) setShowSignUp(false);
  };
  const toggleSignUp = () => {
    setShowSignUp(!showSignUp);
    if (menuOpen) setMenuOpen(false);
    if (showSignIn) setShowSignIn(false);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {isLogin && (
          <div className="NavBar-mobile">
            <div className="container">
              <div className="navbar-links" style={{ position: "relative" }}>
                {navLinks.map((link, idx) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    ref={el => navLinksRef.current[idx] = el}
                    className={location.pathname.startsWith(link.to) ? "active" : ""}
                  >
                    {link.icon} <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="navbar-container">
          <div className="navbar-logo">
            <Link to='/'><h1><span>Free</span>Cash</h1></Link>
            <button className="menu-toggle" onClick={toggleMenu}>
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
            <div className="navbar-links">
              {isLogin && (
                <Link to="/Earn">
                  <FaMoneyBillTransfer /> <span>earn</span>
                </Link>
              )}
              {isLogin && (
                <Link to="/Cashout">
                  <TbCashRegister /> <span>cashout</span>
                </Link>
              )}
              {isLogin && (
                <Link to="/offers">
                  <IoGameController /> <span>My offers</span>
                </Link>
              )}
              {isLogin && (
                <div className="linkMenue">
                  <Link to="/Profile">
                    <FaGift /> <span>Rewards</span><IoIosArrowDown />
                  </Link>
                  <div className='linkMenue-content'>
                    <Link to="/Profile"><TbFileInvoice /> <span>Quests</span></Link>
                    <Link to="/Profile"><BiMoneyWithdraw /> <span>Bonuses</span></Link>
                    <Link to="/Profile"><IoMdPersonAdd /> <span>Invite friends</span></Link>
                  </div>
                </div>
              )}
            </div>
            <div className="btn_auth">
              {isLogin ? (
                <div className="user-info-navbar">
                  <span className="wallet-balance">$125.75</span>
                  <div className="user-name">
                    <img
                      src="https://randomuser.me/api/portraits/men/32.jpg"
                      alt="profile"
                      className="profile-avatar"
                    />
                    <span className="profile-username">Alex_Smith</span>
                  </div>
                  <span className="notification-bell">
                    <IoNotificationsSharp />
                  </span>
                </div>
              ) : (
                <>
                  <button className="signin-btn" onClick={toggleSignIn}>
                    <FaRegUser /> <span>sign in</span>
                  </button>
                  <button className="signup-btn" onClick={toggleSignUp}>
                    <SlKey /> <span>sign up</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* نافذة تسجيل الدخول */}
      {showSignIn && (
        <div
          className="modal-overlay"
          onClick={toggleSignIn}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '1rem',
            overflowY: 'auto',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          <div className="modal-content" style={{position: 'relative'}} onClick={e => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={toggleSignIn}
              style={{
                position: 'absolute',
                top: '20px',
                right: '30px',
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '30px',
                cursor: 'pointer',
                zIndex: 2001,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                transition: 'background-color 0.2s ease'
              }}
              onMouseOver={e => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)')}
              onMouseOut={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <IoIosCloseCircleOutline />
            </button>
            <SignIn />
          </div>
        </div>
      )}
      {showSignUp && (
        <div className="modal-overlay" onClick={toggleSignUp}   style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '1rem',
            overflowY: 'auto',
            animation: 'fadeIn 0.3s ease'
          }}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{position: 'relative'}}  >
            <button className="modal-close" onClick={toggleSignUp} style={{
                position: 'absolute',
                top: '20px',
                right: '30px',
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '30px',
                cursor: 'pointer',
                zIndex: 2001,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                transition: 'background-color 0.2s ease'
              }} >
              <IoIosCloseCircleOutline />
            </button>
            <SignUp />
          </div>
        </div>
      )}
    </>
  )
}