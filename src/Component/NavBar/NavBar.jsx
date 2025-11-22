import React, { useState, useEffect, useRef } from 'react'
import { TbCashRegister, TbFileInvoice } from 'react-icons/tb'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './NavBar.css';
import './InviteModal.css';
import './custom-notif-dropdown.css';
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
import { FaBell } from 'react-icons/fa';
import icon from '../../Assets/image.png';
import Pusher from 'pusher-js';

export default function NavBar({ toggleSignIn }) {
  const { isAuthenticated, user, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [referralLink, setReferralLink] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 853);
  const [isSmall, setIsSmall] = useState(window.innerWidth < 800);
  const [mobileRewardsOpen, setMobileRewardsOpen] = useState(false);

  // Notifications state
  const [notifications, setNotifications] = useState([]); // each: {id, data:{title,body,action_url,extra}, read_at}
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);

  const location = useLocation();
  const navLinksRef = useRef([]);
  const indicatorRef = useRef();
  const notifDropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 853);
      setIsSmall(window.innerWidth < 800);
      if (window.innerWidth > 853) {
        setMenuOpen(false);
        setMobileRewardsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);

    const handleClickOutside = (e) => {
      if (notifDropdownRef.current && !notifDropdownRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Using user data
  const userImage = user?.image || '';
  const userWallet = user?.wallet || '0';
  const userName = user?.name || '';
  const Email = user?.email || '';

  const navLinks = [
    { to: "/Earn", label: "earn", icon: <FaMoneyBillTransfer /> },
    { to: "/Cashout", label: "cashout", icon: <BiMoneyWithdraw /> },
    { to: "/my-offers", label: "My offers", icon: <IoGameController /> },
    { to: "/Profile", label: "Rewards", icon: <FaGift /> }
  ];

  useEffect(() => {
  

    // If URL contains an invite code like /ref/uqbL83atxuNQpHzd, save the code to localStorage
    try {
      const match = location.pathname.match(/^\/ref\/([^\/\?#]+)/i);
      if (match && match[1]) {
        localStorage.setItem('invite', match[1]);
      }
    } catch (e) {
      console.error('Failed to parse/save invite code from URL', e);
    }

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

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const openMobileRewardsMenu = (e) => {
    // e.preventDefault();
    console.log('da')
       https.post('/invite/create')
      .then((res) => {
        console.log(res.data);
        setReferralLink(`https://dumbucks.com/ref/${res.data.invitation.token}`);
      })
      .catch(err => {
        console.error('Failed to generate new link:', err);
      });
    setMobileRewardsOpen(true);
  };
  const closeMobileRewardsMenu = () => setMobileRewardsOpen(false);

  const toggleSignUp = () => {
    setShowSignUp(!showSignUp);
    if (menuOpen) setMenuOpen(false);
  };

  const handleToggleSignIn = () => {
    setShowSignIn(v => !v);
    if (menuOpen) setMenuOpen(false);
  };

  const handleInviteFriends = (e) => {
    e.preventDefault();
    setShowInviteModal(true);
    if (isMobile) setMenuOpen(false);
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
    // const randomString = Math.random().toString(36).substring(2, 8);
    https.post('/invite/create')
      .then((res) => {
        console.log(res.data.invitation.token);
        setReferralLink(`https://dumbucks.com/ref/${res.data.invitation.token}`);
      })
      .catch(err => {
        console.error('Failed to generate new link:', err);
      });

    
  };

  const showFakeLead = localStorage.getItem('btn-Live-Lead') == 'false' ? false : true;

  // Fetch notifications list
  const fetchNotifications = async () => {
    try {
      const { data } = await https.get('/user/notifications');
      setNotifications(Array.isArray(data?.data) ? data.data : []);
      setUnreadCount(Number(data?.unread_count || 0));
    } catch (e) {
      // Non-blocking
      console.error('Failed to fetch notifications', e);
    }
  };

  // Subscribe to user channel for real-time notifications
  useEffect(() => {
    if (!isAuthenticated || !user?.id) return;

    fetchNotifications();

    // ربط مع قناة عامة في Pusher
    const pusher = new Pusher('b11a6020153faceec728', {
      cluster: 'eu'
    });
    const channelName = `App.Models.User.${user.id}`;
    const channel = pusher.subscribe(channelName);
    // استقبال إشعار Laravel الافتراضي
    channel.bind('Illuminate\\Notifications\\Events\\BroadcastNotificationCreated', function(data) {
      console.log('Pusher notification event received:', data);
      setNotifications(prev => [{ id: data?.id || String(Date.now()), data: data, read_at: null }, ...prev].slice(0, 50));
      setUnreadCount(prev => prev + 1);
    });
    // استقبال event AdminPusherNotification
    channel.bind('AdminPusherNotification', function(data) {
      console.log('AdminPusherNotification event received:', data);
      setNotifications(prev => [{ id: String(Date.now()), data: data, read_at: null }, ...prev].slice(0, 50));
      setUnreadCount(prev => prev + 1);
    });
    return () => {
      try { channel.unbind('Illuminate\\Notifications\\Events\\BroadcastNotificationCreated'); } catch (_) {}
      try { channel.unbind('AdminPusherNotification'); } catch (_) {}
      try { pusher.unsubscribe(channelName); pusher.disconnect(); } catch (_) {}
    };
  }, [isAuthenticated, user?.id]);

  // When a user logs in, if there's an invite code saved in localStorage, register it with the API
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const inviteCode = localStorage.getItem('invite');
      if (!inviteCode) return;

      https.post('/invite/register', { invite: inviteCode })
        .then((res) => {
          // If the server responds with HTTP 200, remove the invite code from storage
          if (res && (res.status === 200 || (res.data && res.data.status === 200))) {
            localStorage.removeItem('invite');
          }
        })
        .catch(err => {
          console.error('Failed to register invite code:', err);
        });
    } catch (e) {
      console.error('Error while sending invite code:', e);
    }
  }, [isAuthenticated]);

  // ربط Pusher مثل FakeLead
  useEffect(() => {
    // جلب user_id من localStorage
    const userId = localStorage.getItem('ID');
    if (!userId) return;

    // إعدادات Pusher من .env
    const key = process.env.REACT_APP_PUSHER_KEY || 'b11a6020153faceec728';
    const cluster = process.env.REACT_APP_PUSHER_CLUSTER || 'eu';

    const pusher = new Pusher(key, {
      cluster,
      forceTLS: true,
    });

    // قناة المستخدم المحدد
    const channelName = `App.Models.User.${userId}`;
    const channel = pusher.subscribe(channelName);

    // استقبال الإشعار
    const onNotification = (data) => {
      console.log('Pusher notification:', data);
      setNotifications(prev => [{ id: data?.id || String(Date.now()), data: data, read_at: null }, ...prev].slice(0, 50));
      setUnreadCount(prev => prev + 1);
    };
    channel.bind('Illuminate\\Notifications\\Events\\BroadcastNotificationCreated', onNotification);

    return () => {
      try { channel.unbind('Illuminate\\Notifications\\Events\\BroadcastNotificationCreated', onNotification); } catch (_) {}
      try { pusher.unsubscribe(channelName); } catch (_) {}
      try { pusher.disconnect(); } catch (_) {}
    };
  }, []);

  // Mark single notification read
  const markAsRead = async (id) => {
    try {
      await https.post(`/user/notifications/read/${id}`);
      setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read_at: new Date().toISOString() } : n)));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (e) {
      console.error('Failed to mark as read', e);
    }
  };

  // Mark all as read
  const markAllAsRead = async () => {
    try {
      await https.post('/user/notifications/read-all');
      setNotifications(prev => prev.map(n => ({ ...n, read_at: new Date().toISOString() })));
      setUnreadCount(0);
    } catch (e) {
      console.error('Failed to mark all as read', e);
    }
  };

  // Toggle dropdown open/close
  const toggleNotif = () => setNotifOpen(v => !v);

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
        <button className="mobile-bell" aria-label="Notifications" onClick={toggleNotif}>
          <FaBell className={notifOpen ? 'bell-active' : ''} />
          {unreadCount > 0 && <span className="badge-dot" />}
        </button>
        {notifOpen && (
          <div className="notifications-dropdown custom-notif-dropdown mobile-notif-dropdown">
            <div className="notifications-header">
              <span className="head_text">notifications</span>
              {unreadCount > 0 && (
                <button className="mark-all" onClick={markAllAsRead}>Mark all as read</button>
              )}
            </div>
            <div className="notifications-list">
              {notifications.length === 0 ? (
                <div className="empty">No notifications yet</div>
              ) : (
                notifications.map((n) => {
                  const title = n?.data?.title ?? 'إشعار';
                  const body = n?.data?.body ?? '';
                  const actionUrl = n?.data?.action_url;
                  const isRead = !!n.read_at;
                  return (
                    <div key={n.id} className={`notif-item ${isRead ? 'read' : 'unread'}`}>
                      <div className="notif-texts" onClick={() => !isRead && markAsRead(n.id)}>
                        <div className="notif-title">{title}</div>
                        <div className="notif-body">{body}</div>
                      </div>
                      <div className="notif-actions">
                        {!isRead && (
                          <button title="Mark all as read" onClick={() => markAsRead(n.id)}>
                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="11" fill="#e50914"/><path d="M7 11.5L10 14.5L15 9.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </button>
                        )}
                        {actionUrl && (
                          <a className="notif-link" href={actionUrl} target="_blank" rel="noreferrer">عرض</a>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  ) : null;

  return (
    <>
      {MobileTopBar}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {isAuthenticated && (
          <div className="NavBar-mobile">
            <div className="container">
              <div className="navbar-links" style={{ position: "relative" }}>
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
            <a href='/' className="navbar-brand" onClick={() => { closeMenu(); window.location.href = '/'; }}>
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
                <div className="user-info-navbar">
                  <button className="mobile-balance cart_dark_model">
                    <span className="refresh-icon"><img src={icon} alt="" /></span>
                    <span className="balance-value">${parseFloat(userWallet || 0).toFixed(2)}</span>
                  </button>       
                  <Link to="/profile" className="profile-avatar-main cart_dark_model">
                    {userImage ? (
                      <img src={userImage} alt="profile" className="profile-avatar" />
                    ) : (
                      <>
                        <div className="profile-avatar-fallback ">
                          {Email ? Email.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div>
                          {userName ? userName.split(' ')[0] : userName}
                        </div>
                      </>
                    )}
                  </Link>

                  {/* Notifications */}
                  <div className="notifications-wrapper" ref={notifDropdownRef}>
                    <button className="notification-bell" onClick={toggleNotif} aria-label="Notifications">
                      <FaBell style={{ fontSize: 23, color: '#f11423' }} />
                      {unreadCount > 0 && <span className="badge">{unreadCount > 99 ? '99+' : unreadCount}</span>}
                    </button>
                    {notifOpen && (
                      <div className="notifications-dropdown custom-notif-dropdown cart_model_dark">
                        <div className="notifications-header">
                          <span style={{fontWeight:'bold',fontSize:'1.2rem',color:'#f11423',letterSpacing:'1px'}}>Notifications</span>
                          {unreadCount > 0 && (
                            <button className="mark-all" onClick={markAllAsRead} style={{background:'#f11423',color:'#fff',borderRadius:'7px',padding:'4px 14px',marginLeft:'10px',border:'none',cursor:'pointer',fontWeight:'bold'}}>Mark all as read</button>
                          )}
                        </div>
                        <div className="notifications-list">
                          {notifications.length === 0 ? (
                            <div className="empty" style={{textAlign:'center',color:'#888',padding:'1.5rem'}}>No notifications yet</div>
                          ) : (
                            notifications.map((n) => {
                              const title = n?.data?.title ?? 'إشعار';
                              const body = n?.data?.body ?? '';
                              const actionUrl = n?.data?.action_url;
                              const isRead = !!n.read_at;
                              return (
                                <div key={n.id} className={`notif-item ${isRead ? 'read' : 'unread'}`} style={{
                                 color:'white',
                                  transition:'background 0.3s',
                                  position:'relative',
                                }}>
                                  <div className="notif-texts" style={{cursor:!isRead?'pointer':'default',padding:'10px 16px'}} onClick={() => !isRead && markAsRead(n.id)}>
                                    <div className="notif-title" style={{fontWeight:'bold',fontSize:'1.05rem',color:'#f11423'}}>{title}</div>
                                    <div className="notif-body" style={{color:'white',marginTop:'2px'}}>{body}</div>
                                  </div>
                                  <div className="notif-actions" style={{position:'absolute',top:'10px',right:'16px'}}>
                                    {!isRead && (
                                      <button title="تحديد كمقروء" onClick={() => markAsRead(n.id)} style={{background:'none',border:'none',cursor:'pointer'}}>
                                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="11" fill="#f11423"/><path d="M7 11.5L10 14.5L15 9.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                      </button>
                                    )}
                                    {actionUrl && (
                                      <a className="notif-link" href={actionUrl} target="_blank" rel="noreferrer" style={{color:'#f11423',fontWeight:'bold',marginLeft:'8px',textDecoration:'underline'}}>عرض</a>
                                    )}
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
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
      {/* <NotificationSender /> */}
    </>
  )
}