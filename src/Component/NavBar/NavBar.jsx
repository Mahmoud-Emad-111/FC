import React, { useState, useEffect, useRef } from 'react'
import { TbCashRegister, TbFileInvoice } from 'react-icons/tb'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './NavBar.css';
import './InviteModal.css';
import { SlKey } from 'react-icons/sl'
import { FaBars, FaMoneyBillTransfer, FaRegUser, FaTrophy } from 'react-icons/fa6';
import { FaGift, FaTimes } from 'react-icons/fa';
import SignIn from '../SignIn/SignIn';
import SignUp from '../SignUp/SignUp';
import { IoGameController, IoNotificationsSharp } from 'react-icons/io5';
import { RxFileText } from 'react-icons/rx';
import { IoIosArrowDown, IoIosCloseCircleOutline, IoMdPersonAdd } from 'react-icons/io';
import { BiMoneyWithdraw } from 'react-icons/bi';
import FakeLead from '../FakeLead/FakeLead';
import https from '../https';
import { useAuth } from '../../contexts/AuthContext';
import { FaWhatsapp, FaFacebookF, FaTelegram, FaCopy, FaRedo } from 'react-icons/fa';
import image from '../../Assets/image.png';
import { FaBell, FaSyncAlt } from 'react-icons/fa';
import icon from '../../Assets/image.png';
export default function NavBar({ toggleSignIn }) {
  const { isAuthenticated, user, logout, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [referralLink, setReferralLink] = useState('https://dumbucks.com/ref/user123');
  const [copySuccess, setCopySuccess] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 853);
  const [isSmall, setIsSmall] = useState(window.innerWidth < 800);
  const [mobileRewardsOpen, setMobileRewardsOpen] = useState(false);

  // For mobile nav indicator
  const location = useLocation();
  const navLinksRef = useRef([]);
  const indicatorRef = useRef();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    
    // إضافة مراقبة لتغيير حجم الشاشة
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 853);
      setIsSmall(window.innerWidth < 800);
      if (window.innerWidth > 853) {
        setMenuOpen(false);
        setMobileRewardsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // استخدام بيانات المستخدم من AuthContext
  const userImage = user?.image || '';
  const userWallet = user?.wallet || '0';
  const userName = user?.name || '';
  const Email = user?.email || '';

  // Mobile nav links
  const navLinks = [
    { to: "/Earn", label: "earn", icon: <FaMoneyBillTransfer /> },
    { to: "/Cashout", label: "cashout", icon: <BiMoneyWithdraw /> },
    { to: "/my-offers", label: "My offers", icon: <IoGameController /> },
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

  // Mobile Rewards submenu controls
  const openMobileRewardsMenu = (e) => {
    e.preventDefault();
    setMobileRewardsOpen(true);
  };
  const closeMobileRewardsMenu = () => setMobileRewardsOpen(false);

  const toggleSignUp = () => {
    setShowSignUp(!showSignUp);
    if (menuOpen) setMenuOpen(false);
  };

  // Local Sign In modal toggle (fallback when no prop is provided)
  const handleToggleSignIn = () => {
    setShowSignIn(v => !v);
    if (menuOpen) setMenuOpen(false);
  };

  const handleInviteFriends = (e) => {
    e.preventDefault();
    setShowInviteModal(true);
    if (isMobile) {
      setMenuOpen(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink)
      .then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      })
      .catch(err => {
        console.error('Failed to copy: ', err);
      });
  };

  const generateNewLink = () => {
    // In a real app, you would call an API to generate a new link
    // For now, we'll just simulate it with a random string
    const randomString = Math.random().toString(36).substring(2, 8);
    setReferralLink(`http://dumbucks.com/ref/${randomString}`);
  };

  // تحقق من حالة btn-Fake-Lead في localStorage
  const showFakeLead = localStorage.getItem('btn-Live-Lead') == 'false' ? false : true;

  // Mobile topbar component (rendered only if authenticated)
  const MobileTopBar = isSmall && isAuthenticated ? (
    <div className="navbar-container navbar-mobile">
      <div className="navbar-mobile-left">
        <div className="mobile-avatar">
          {userImage ? <img src={userImage} alt="avatar" /> : <Link to="/profile">{(userName ? userName[0].toUpperCase() : 'M')}</Link>}
        </div>
      </div>
      <div className="navbar-mobile-center">
        <button className="mobile-balance cart_dark_model">
          <span className="refresh-icon"><img src={icon} alt="" /></span>
          <span className="balance-value">${parseFloat(userWallet || 0).toFixed(2)}</span>
        </button>
      </div>
      <div className="navbar-mobile-right">
        <button className="mobile-bell" aria-label="Notifications"><FaBell /></button>
      </div>
    </div>
  ) : null;

  // داخل الـ return الرئيسي
  return (
    <>
      {MobileTopBar}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {isAuthenticated && (
          <div className="NavBar-mobile">
            <div className="container">
              <div className="navbar-links" style={{ position: "relative" }}>
                {/* <div className="nav-indicator" ref={indicatorRef}></div> */}
                {navLinks.map((link, idx) => {
                  const isRewards = link.label === "Rewards";
                  const onClickHandler = isMobile && isRewards ? openMobileRewardsMenu : closeMenu;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      ref={el => navLinksRef.current[idx] = el}
                      className={location.pathname.startsWith(link.to) ? "active" : ""}
                      onClick={onClickHandler}
                    >
                      {link.icon} <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
  
    <div className={`navbar-container main_navBar ${isAuthenticated && isSmall ? 'hidden-on-small' : ''}`}>
          <div className="navbar-logo">
            <a href='/' className="navbar-brand" onClick={() => { closeMenu(); /* full reload */ window.location.href = '/'; }}>
              <img src={image} alt="DumBucks Logo" className="navbar-logo-img" /> 
              <h1 className="navbar-logo-text"><span>um</span>bucks</h1>
            </a>
            <button className="menu-toggle" onClick={toggleMenu}>
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
            <div className="navbar-links">
              {isAuthenticated && (
                <NavLink to="/Earn" className={({isActive}) => isActive ? 'nav-link active-link' : 'nav-link'} onClick={closeMenu}>
                  <FaMoneyBillTransfer /> <span>earn</span>
                </NavLink>
              )}
              {isAuthenticated && (
                <NavLink to="/Cashout" className={({isActive}) => isActive ? 'nav-link active-link' : 'nav-link'} onClick={closeMenu}>
                  <TbCashRegister /> <span>cashout</span>
                </NavLink>
              )}
              {isAuthenticated && (
                <NavLink to="/my-offers" className={({isActive}) => isActive ? 'nav-link active-link' : 'nav-link'} onClick={closeMenu}>
                  <IoGameController /> <span>My offers</span>
                </NavLink>
              )}
              {isAuthenticated && (
                <div className="linkMenue">
                  <button to="/leaderboard" onClick={closeMenu}>
                    <FaGift /> <span>Rewards</span><IoIosArrowDown />
                  </button>
                  <div className='linkMenue-content cart_dark'>
                    <Link to="/bonuses" onClick={closeMenu}><TbFileInvoice /> <span>Quests</span></Link>
                    <Link to="/leaderboard" onClick={closeMenu}><FaTrophy /> <span>Leaderboard</span></Link>
                    <Link to="#"  onClick={handleInviteFriends}><IoMdPersonAdd /> <span>Invite friends</span></Link>
                  </div>
                </div>
              )}
            </div>
            <div className="btn_auth">
              {loading ? null : isAuthenticated ? (
                <Link to="/Profile" className="user-info-navbar" onClick={closeMenu}>
              <button className="mobile-balance cart_dark_model">
                <span className="refresh-icon"><img src={icon} alt="" /></span>
                <span className="balance-value">${parseFloat(userWallet || 0).toFixed(2)}</span>
              </button>       
                <div className="user-name">
                    {userImage ? (
                      <img
                        src={userImage}
                        alt="profile"
                        className="profile-avatar"
                      />
                    ) : (
                    <div className='cart_dark_model profile-avatar-main'>
                       <div className="profile-avatar-fallback ">
                        {Email ? Email.charAt(0).toUpperCase() : "U"}
                      </div>
                      <div>
                        {userName ? userName.split(' ')[0] : userName}

                      </div>
                    </div>
                    )}
                    {/* <span className="profile-username">{userName}</span> */}
                  </div>
                  <span className="notification-bell">
                    <IoNotificationsSharp />
                  </span>
                </Link>
              ) : (
                <>
                  <button className="signin-btn" onClick={toggleSignIn || handleToggleSignIn}>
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
      
      {/* Mobile Rewards Submenu */}
      {isMobile && mobileRewardsOpen && (
        <div className="mobile-submenu-overlay" onClick={closeMobileRewardsMenu}>
          <div className="mobile-submenu" onClick={e => e.stopPropagation()}>
            <div className='linkMenue-content cart_dark'>
              <Link to="/bonuses" onClick={closeMobileRewardsMenu}><TbFileInvoice /> <span>Quests</span></Link>
              <Link to="/leaderboard" onClick={closeMobileRewardsMenu}><FaTrophy /> <span>Leaderboard</span></Link>
              <Link to="#"  onClick={(e) => { closeMobileRewardsMenu(); handleInviteFriends(e); }}><IoMdPersonAdd /> <span>Invite friends</span></Link>
            </div>
          </div>
        </div>
      )}

      {/* Invite Friends Modal */}
      {showInviteModal && (
        <div className="modal-overlay" onClick={() => setShowInviteModal(false)}>
          <div className="modal-content invite-modal cart_dark_model" onClick={e => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setShowInviteModal(false)}
            >
              <IoIosCloseCircleOutline />
            </button>
            
            <div className="invite-modal-header">
              <h2>Invite Friends</h2>
              <p>Share your referral link with friends and earn 5% of their earnings!</p>
            </div>
            
            <div className="invite-modal-body">
              <div className="referral-link-container">
                <input 
                  type="text" 
                  value={referralLink} 
                  readOnly 
                  className="referral-link-input"
                />
                <div className="referral-link-actions">
                  <button 
                    className={`copy-link-btn ${copySuccess ? 'success' : ''}`} 
                    onClick={copyToClipboard}
                  >
                    <FaCopy /> {copySuccess ? 'Copied!' : 'Copy'}
                  </button>
                  <button className="generate-link-btn" onClick={generateNewLink}>
                    <FaRedo /> New Link
                  </button>
                </div>
              </div>
              
              <div className="share-options">
                <h3>Share your referral link</h3>
                <div className="social-share-buttons">
                  <a 
                    href={`https://wa.me/?text=Join me on FreeCash and earn free money! ${referralLink}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="share-btn whatsapp"
                  >
                    <FaWhatsapp />
                    <span>WhatsApp</span>
                  </a>
                  <a 
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="share-btn facebook"
                  >
                    <FaFacebookF />
                    <span>Facebook</span>
                  </a>
                  <a 
                    href={`https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=Join me on FreeCash and earn free money!`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="share-btn telegram"
                  >
                    <FaTelegram />
                    <span>Telegram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {showSignIn && <SignIn toggleSignIn={handleToggleSignIn} />}
      {showSignUp && <SignUp toggleSignIn={handleToggleSignIn} toggleSignUp={toggleSignUp} />}
      {showFakeLead && <FakeLead />}
    </>
  )
}
