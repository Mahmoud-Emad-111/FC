import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { FaCog, FaArrowRight, FaCoins, FaUsers, FaMoneyBillWave, FaChartLine, FaCheck, FaPlay } from 'react-icons/fa';
import './Profile.css';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import ProfileCart from '../ProfileCart/ProfileCart';
import https from '../https';
import FakeLead from '../FakeLead/FakeLead';
import { Link, useNavigate } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('inProgress'); // تغيير التاب الافتراضي إلى inProgress
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [cashoutStats, setCashoutStats] = useState(null);
  const [cashoutLoading, setCashoutLoading] = useState(true);
  const [myOffers, setMyOffers] = useState([]);
  const [myOffersLoading, setMyOffersLoading] = useState(true);
  const navigate = useNavigate();

  // Modal state
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: '',
    title: '',
    message: '',
    onClose: null
  });

  // Setup modal handler
  useEffect(() => {
    console.log('🚀 Profile.jsx - Setting up modal handlers...');
    
    const showModal = (modalData) => {
      console.log('🎯 Profile showModal called with:', modalData);
      setModalState({
        isOpen: true,
        ...modalData
      });
    };

    setGlobalModalHandler(showModal);
    window.showAlertModal = showModal;

    return () => {
      setGlobalModalHandler(null);
      window.showAlertModal = null;
    };
  }, []);

  const closeModal = () => {
    if (modalState.onClose) {
      modalState.onClose();
    }
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  // حالة الزر من localStorage
  const [showFakeLead, setShowFakeLead] = useState(
    localStorage.getItem('btn-Live-Lead') !== 'false' // Default to true unless explicitly set to false
  );

  // Set default value in localStorage if not exists
  useEffect(() => {
    if (localStorage.getItem('btn-Live-Lead') === null) {
      localStorage.setItem('btn-Live-Lead', 'true');
      console.log('🎯 FakeLead set to default: enabled');
    } else {
      console.log('🎯 FakeLead current state:', localStorage.getItem('btn-Live-Lead'));
    }
  }, []);

  const fetchProfile = useCallback(async () => {
    try {
      console.log('📡 Fetching profile data...');
      const res = await https.post('/user/Profile');

      if (res.data.status === 'success') {
        setProfile(res.data.data);
        console.log('✅ Profile loaded successfully:', res.data.data);
      } else {
        console.error('❌ Profile fetch failed:', res.data.message);
      }
    } catch (error) {
      console.error('❌ Profile fetch failed:', error);
      if (error.response?.status === 401) {
        console.log('🔓 Session expired');
        // Stay on page, don't redirect
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    console.log('🔄 Profile component mounted, fetching data...');
    fetchProfile();
  }, [fetchProfile]);

  // Debug: Log profile data when it changes
  useEffect(() => {
    if (profile && Object.keys(profile).length > 0) {
      console.log('👤 Profile data updated:', {
        name: profile.name,
        email: profile.email,
        wallet: profile.wallet,
        avatar: profile.avatar,
        referrals_count: profile.referrals_count
      });
    }
  }, [profile]);

  // جلب إحصائيات الـ cashout
  const fetchCashoutStats = useCallback(async () => {
    try {
      setCashoutLoading(true);
      const response = await https.get('/Cashout/stats');
      if (response.data && response.data.status === "success") {
        setCashoutStats(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching cashout stats:', error);
    } finally {
      setCashoutLoading(false);
    }
  }, []);

  // جلب العروض قيد التنفيذ
  const fetchMyOffers = useCallback(async () => {
    try {
      setMyOffersLoading(true);
      const response = await https.get('/Offers/my-offers');
      if (response.data) {
        setMyOffers(response.data);
      }
    } catch (error) {
      console.error('Error fetching my offers:', error);
      setMyOffers([]);
    } finally {
      setMyOffersLoading(false);
    }
  }, []);

  // تحميل البيانات الإضافية
  useEffect(() => {
    fetchCashoutStats();
    fetchMyOffers();
  }, [fetchCashoutStats, fetchMyOffers]);

  // عند تغيير الزر
  const handleFakeLeadToggle = () => {
    const newValue = !showFakeLead;
    setShowFakeLead(newValue);
    localStorage.setItem('btn-Live-Lead', newValue ? 'true' : 'false');
    console.log('🎯 FakeLead toggled to:', newValue ? 'enabled' : 'disabled');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  const Logout=() => {
    https.post('user/logout').then(
      res => {
        if (res.status === 200) {
          localStorage.clear();     
          window.location.href = "/"; // إعادة توجيه المستخدم إلى الصفحة الرئيسية بعد تسجيل الخروج     
        }

         // إعادة توجيه المستخدم إلى الصفحة الرئيسية بعد تسجيل الخروج
      }
    ).catch(
      error => {
        console.error("Logout error:", error);
      }
    ) // أو استخدم navigate('/') لو عندك useNavigate
  };

  const DeleteAccount=() => {
    https.post('user/DeleteAccount').then(
      res => {
        if (res.status === 200) {
          localStorage.clear();     
          window.location.href = "/"; // إعادة توجيه المستخدم إلى الصفحة الرئيسية بعد تسجيل الخروج     
        }

         // إعادة توجيه المستخدم إلى الصفحة الرئيسية بعد تسجيل الخروج
      }
    ).catch(
      error => {
        console.error("DeleteAccount error:", error);
      }
    ) // أو استخدم navigate('/') لو عندك useNavigate
  };
  // حساب نسبة التقدم
  const calculateProgress = (offer) => {
    if (!offer || !offer.events || offer.events.length === 0) return 0;
    const completedEvents = offer.events.filter(event => event.status === 1);
    return Math.round((completedEvents.length / offer.events.length) * 100);
  };

  // تنسيق العملة
  const formatCurrency = (cents) => {
    // return `$${(cents / 100000).toFixed(2)}`;
    return `$${(cents)}`;
  };
  //User Levles
  const wallet = Number(profile?.wallet ?? profile?.total_earnings ?? 0) || 0;
  const level = Math.max(0, Math.floor(wallet / 10));
  const currentLevelStart = level * 10;
  const inLevel = Math.min(10, Math.max(0, wallet - currentLevelStart));
  const progressPercent = Math.round((inLevel / 10) * 100);
  const cartItmes = [
    {
      title: "Total Earnings",
      number: loading ? "..." : `$${(profile?.total_earnings ?? profile?.wallet ?? 0)}`,
      icon: <FaMoneyBillWave />,
    },
    {
      title: "Completed Offers",
      number: loading ? "..." : (profile?.completed_offers ?? (myOffers?.filter(offer => offer.status === 'completed')?.length || 0)),
      icon: <FaCoins />,
    },
    {
      title: "Current Level",
      number: level,
      icon: <FaUsers />,
    },
    {
      title: "Earnings Last 30 Days",
      number: (loading && cashoutLoading) ? "..." : `$${(profile?.earnings_last_30_days ?? cashoutStats?.total_amount ?? 0)}`,
      icon: <FaChartLine />,
    },
  ];

  // مصفوفة للـ skeleton أثناء التحميل
  const skeletonArray = Array(3).fill(0);

  return (
    <div className="profile-page">
      <NavBar />
      <div className="container" style={{ paddingTop: "100px" }}>
        {/* Settings button */}
        <div className="settings-button">
          <button onClick={() => setShowSettings(true)}>
            <FaCog /> Settings
          </button>
        </div>

        {/* Settings Modal */}
        {showSettings && (
          <div className="profile-settings-modal-overlay" onClick={() => setShowSettings(false)}>
            <div className="profile-settings-modal cart_dark" onClick={e => e.stopPropagation()}>
              <button className="close-modal-btn" onClick={() => setShowSettings(false)}>×</button>
              <div className="profile-settings-content">
                <div className="profile-settings-header">
                          <div className="avatar">
                {loading ? (
                  <div style={{ width: 80, height: 80, background: "#222", borderRadius: "50%" }} />
                ) : profile?.avatar ? (
                  <img
                    src={profile.avatar}
                    alt="User avatar"
                    style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover" }}
                  />
                ) : (
                  <div className="avatar-fallback" style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "#dc2d32",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    fontWeight: "bold",
                    color: "white"
                  }}>
                    {profile?.name ? profile.name.charAt(0).toUpperCase() : "U"}
                  </div>
                )}
              </div>
                  <div>
                    <h2 style={{margin: 0}}>{loading ? "Loading..." : profile?.name || "User"}</h2>
                    <span style={{fontSize: 14, color: "#bbb"}}>{loading ? "Loading..." : profile?.email || "No email"}</span>
                  </div>
                </div>
                <div className="profile-settings-body">
                  <div className="profile-settings-info cart_dark_model">
                    <h3>Information</h3>
                    {/* <div className="info-row">
                      <span>Freecash ID</span>
                      <span style={{color: "#10b981", cursor: "pointer"}}>44528929</span>
                    </div> */}
                    <div className="info-row">
                      <span>Referrer</span>
                      <span>-</span>
                    </div>
               
                    <div className="info-row">
                      <span>Date joined</span>
                      <span>{new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="profile-settings-options cart_dark_model">
                    <h3>Settings</h3>
             
                 
             
                    <div className="option-row">
                      <span>Live Stats</span>
                      <label className="switch">
                        <input
                          type="checkbox"
                          className="btn-Fake-Lead"
                          checked={showFakeLead}
                          onChange={handleFakeLeadToggle}
                        />
                        <span className={`slider${showFakeLead ? ' active' : ''}`}></span>
                      </label>
                    </div>
                    <div className="option-row">
                      <span>Email  </span>
                      <span style={{color: "#ef4444"}}>   {profile?.email}</span>
                    </div>
                    {/* زرار تسجيل الخروج */}
                    <div className="option-row" style={{justifyContent: "center", marginTop: "18px"}}>
                      <button
                        className="logout-btn"
                        style={{
                          background: "#ef4444",
                          color: "#fff",
                          border: "none",
                          borderRadius: "8px",
                          padding: "8px 28px",
                          fontWeight: "bold",
                          fontSize: "0.9rem",
                          cursor: "pointer",
                          transition: "background 0.2s"
                        }}
                        onClick={Logout}
                      >
                        Logout
                      </button>

                        <button
                        className="logout-btn cart_dark_model"
                        style={{
                          background: "#ef4444",
                          color: "#e50914",
                          border: "1px solid #e50914",
                          borderRadius: "8px",
                          padding: "8px 22px",
                          fontWeight: "bold",
                          fontSize: "0.9rem",
                          cursor: "pointer",
                          transition: "background 0.2s"
                        }}
                        onClick={DeleteAccount}
                      >
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Top section */}
        <div className="top-section">
          {/* User card */}
          <div className="user-card cart_dark">
            <div className="user-info">
              <div className="avatar">
                {loading ? (
                  <div style={{ width: 100, height: 100, background: "#222", borderRadius: "50%" }} />
                ) : profile?.avatar ? (
                  <img
                    src={profile.avatar}
                    alt="User avatar"
                    style={{ width: 100, height: 100, borderRadius: "50%", objectFit: "cover" }}
                  />
                ) : (
                  <div className="avatar-fallback" style={{
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: "#dc2d32",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "36px",
                    fontWeight: "bold",
                    color: "white"
                  }}>
                    {profile?.name ? profile.name.charAt(0).toUpperCase() : "U"}
                  </div>
                )}
              </div>
              <div className="user-details">
                <h2>{loading ? "Loading..." : profile?.name || "User"}</h2>
                <p className="join-date">{loading ? "Loading..." : profile?.email || "No email"}</p>
                {/* User Level */}
                {(() => {
               
                  return (
                    <div style={{ marginTop: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <span style={{ color: '#bbb', fontSize: 13 }}>Level</span>
                        <span style={{ color: '#fff', fontWeight: 700 }}>Lv. {level} — ${inLevel.toFixed(2)} / $10</span>
                      </div>
                      <div style={{ width: '100%', height: 8, background: 'rgba(255,255,255,0.08)', borderRadius: 999, overflow: 'hidden' }}>
                        <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #590106, #ff000d)', boxShadow: '0 0 8px rgba(185, 16, 16, 0.6)' }} />
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* Stats card */}
          <div className="stats-card cart_dark">
            {cartItmes.map((item, index) => (
              <ProfileCart
                key={index}
                title={item.title}
                number={item.number}
                icon={item.icon}
              />
            ))}
          </div>
        </div>

        {/* Tabs section */}
        <div className="tabs-section ">
          <div className="tabs ">
            <button
              className={activeTab === 'inProgress' ? 'active' : ''}
              onClick={() => handleTabChange('inProgress')}
            >
              Earnings in progress
            </button>
           
            <button
              className={activeTab === 'withdrawals' ? 'active' : ''}
              onClick={() => handleTabChange('withdrawals')}
            >
              Withdrawals
            </button>
          </div>

          {/* Tab content */}
          <div className="tab-content cart_dark">
            {activeTab === 'inProgress' && (
              <div className="in-progress-content">
                {myOffersLoading ? (
                  <div className="offers-loading">
                    <div className="offers-table-skeleton">
                      <div className="table-header-skeleton">
                        <Skeleton height={40} width="100%" highlightColor='#141524' baseColor="#252539" />
                      </div>
                      {skeletonArray.map((_, idx) => (
                        <div key={idx} className="table-row-skeleton">
                          <Skeleton height={60} width="100%" highlightColor='#141524' baseColor="#252539" />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : myOffers.length > 0 ? (
                  <div className="offers-table-container cart_dark">
                    <table className="offers-table">
                      <thead>
                        <tr>
                          <th>Offer</th>
                          <th>Progress</th>
                          <th>Completed Steps</th>
                          <th>Reward</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {myOffers.map((offer) => {
                          // حساب الخطوات المكتملة والمتبقية
                          const completedEvents = offer.events.filter(event => event.status === 1);
                          const completedCount = completedEvents.length;
                          const totalCount = offer.events.length;
                          const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
                          
                          // حساب المبلغ المكتسب
                          const earnedAmount = completedEvents.reduce((sum, event) => sum + event.payout, 0);
                          
                          return (
                            <tr key={offer.id}>
                              <td className="offer-cell">
                                <div className="offer-info">
                                  <div className="offer-image">
                                    <img src={offer.image_url} alt={offer.name} />
                                  </div>
                                  <div className="offer-name">
                                    <h3>{offer.name}</h3>
                                  </div>
                                </div>
                              </td>
                              <td className="progress-cell">
                                <div className="progress-container">
                                  <div className="progress-bar">
                                    <div 
                                      className="progress" 
                                      style={{ width: `${progressPercent}%` }}
                                    ></div>
                                  </div>
                                  <div className="progress-text">
                                    <span>{completedCount}/{totalCount}</span>
                                    <span>{progressPercent}%</span>
                                  </div>
                                </div>
                              </td>
                              <td className="steps-cell">
                                {completedEvents.length > 0 ? (
                                  <div className="completed-steps">
                                    {completedEvents.map((event, index) => (
                                      <div key={event.id} className="step-badge">
                                        {event.name.substring(0, 15)}{event.name.length > 15 ? '...' : ''}
                                      </div>
                                    )).slice(0, 2)}
                                    {completedEvents.length > 2 && (
                                      <div className="step-badge more">+{completedEvents.length - 2}</div>
                                    )}
                                  </div>
                                ) : (
                                  <span className="no-steps">No steps completed</span>
                                )}
                              </td>
                              <td className="reward-cell">
                                <div className="reward-amount">
                                  {formatCurrency(offer.payout_cents)}
                                </div>
                              </td>
                              <td className="action-cell">
                                <Link to='/my-offers' className="continue-btn">
                                  Continue
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="no-offers">
                    <h3>No offers in progress</h3>
                    <p>Start earning by completing offers</p>
                    <button onClick={() => navigate('/Offers')}>
                      Browse Offers
                    </button>
                  </div>
                )}
              </div>
            )}

         

            {activeTab === 'withdrawals' && (
              <div className="withdrawals-content">
                {cashoutLoading ? (
                  <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading your cashout statistics...</p>
                  </div>
                ) : cashoutStats ? (
                  <div className="cashout-dashboard">
                    <div className="cashout-header">
                      <h3>Cashout Dashboard</h3>
                      <button className="new-cashout-btn" onClick={() => navigate('/Cashout')}>
                        Request New Cashout
                      </button>
                    </div>
                    
                    <div className="cashout-balance-card">
                      <div className="balance-info">
                        <div className="balance-label">Current Balance</div>
                        <div className="balance-value">${cashoutStats.current_balance || "0.00"}</div>
                        <div className="balance-description">Available for withdrawal</div>
                      </div>
                      <div className="balance-icon">
                        <FaMoneyBillWave />
                      </div>
                    </div>
                    
                    <div className="cashout-stats-grid">
                      <div className="stat-card">
                        <div className="stat-icon pending-icon"></div>
                        <div className="stat-details">
                          <div className="stat-value">${cashoutStats.pending_amount || "0.00"}</div>
                          <div className="stat-label">Pending Withdrawals</div>
                        </div>
                        <div className="stat-count">{cashoutStats.pending_count || 0} requests</div>
                      </div>
                      
                      <div className="stat-card">
                        <div className="stat-icon requested-icon"></div>
                        <div className="stat-details">
                          <div className="stat-value">${cashoutStats.total_requested || "0.00"}</div>
                          <div className="stat-label">Total Requested</div>
                        </div>
                      </div>
                      
                      <div className="stat-card">
                        <div className="stat-icon approved-icon"></div>
                        <div className="stat-details">
                          <div className="stat-value">${cashoutStats.total_approved || "0.00"}</div>
                          <div className="stat-label">Total Approved</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="cashout-history">
                      <h4>Recent Withdrawals</h4>
                      {cashoutStats.pending_count > 0 ? (
                        <div className="history-placeholder">
                          <p>You have {cashoutStats.pending_count} pending withdrawal requests.</p>
                          <p>Total amount: ${cashoutStats.pending_amount}</p>
                        </div>
                      ) : (
                        <div className="history-placeholder">
                          <p>No recent withdrawal activity</p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="no-cashout-data">
                    <div className="no-data-icon">
                      <img src="https://img.icons8.com/fluency/96/null/withdrawal.png" alt="Withdrawal" />
                    </div>
                    <h3>No Withdrawal History</h3>
                    <p>You haven't made any withdrawal requests yet. Start earning and cash out your rewards!</p>
                    <button className="start-cashout-btn" onClick={() => navigate('/Cashout')}>
                      Request Your First Cashout <FaArrowRight />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
      {/* إظهار FakeLead فقط إذا كان الزر مفعل */}
      {/* Modal */}
      {modalState.isOpen && (
        <AlertModal
          isOpen={modalState.isOpen}
          type={modalState.type}
          title={modalState.title}
          message={modalState.message}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
