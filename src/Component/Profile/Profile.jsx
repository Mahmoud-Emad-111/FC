import React, { useState, useEffect } from 'react';
import { FaCog, FaArrowRight, FaCoins, FaUsers, FaMoneyBillWave, FaChartLine } from 'react-icons/fa';
import './Profile.css';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import ProfileCart from '../ProfileCart/ProfileCart';
import https from '../https';
import FakeLead from '../FakeLead/FakeLead';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('inProgress');
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const navigate = useNavigate();

  // حالة الزر من localStorage
  const [showFakeLead, setShowFakeLead] = useState(
    localStorage.getItem('btn-Fake-Lead') === 'true'
  );

  // Fetch user profile on mount
  useEffect(() => {
    https.post('/user/Profile')
      .then(res => {
        setProfile(res.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // عند تغيير الزر
  const handleFakeLeadToggle = () => {
    const newValue = !showFakeLead;
    setShowFakeLead(newValue);
    localStorage.setItem('btn-Fake-Lead', newValue ? 'true' : 'false');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  const Logout=() => {
    https.post('user/logout').then(
      res => {
        if (res.status === 200) {
          localStorage.clear();     
          navigate('/'); // إعادة توجيه المستخدم إلى الصفحة الرئيسية بعد تسجيل الخروج     
        }

         // إعادة توجيه المستخدم إلى الصفحة الرئيسية بعد تسجيل الخروج
      }
    ).catch(
      error => {
        console.error("Logout error:", error);
      }
    ) // أو استخدم navigate('/') لو عندك useNavigate
  };

  const cartItmes = [
    {
      title: "Total Earnings",
      number: '$'+profile?.wallet || "0",
      icon: <FaMoneyBillWave />,
    },
    {
      title: "Completed Offers",
      number: "0",
      icon: <FaCoins />,
    },
    {
      title: "Users Referred",
      number: "0",
      icon: <FaUsers />,
    },
    {
      title: "Earnings Last 30 Days",
      number: "$0",
      icon: <FaChartLine />,
    },
  ];

  return (
    <div className="profile-page">
      <NavBar />
      <div className="container" style={{ paddingTop: "100px" }}>
        {/* Settings button */}
        <div className="settings-button">
          <button onClick={() => setShowSettings(true)}>
            <FaCog />
          </button>
        </div>

        {/* Settings Modal */}
        {showSettings && (
          <div className="profile-settings-modal-overlay" onClick={() => setShowSettings(false)}>
            <div className="profile-settings-modal" onClick={e => e.stopPropagation()}>
              <button className="close-modal-btn" onClick={() => setShowSettings(false)}>×</button>
              <div className="profile-settings-content">
                <div className="profile-settings-header">
                  <img
                    src={profile?.image ? profile.image : "https://randomuser.me/api/portraits/men/32.jpg"}
                    alt="User avatar"
                    className="profile-settings-avatar"
                  />
                  <div>
                    <h2 style={{margin: 0}}>{profile?.name}</h2>
                    <span style={{fontSize: 14, color: "#bbb"}}>{profile?.email}</span>
                  </div>
                </div>
                <div className="profile-settings-body">
                  <div className="profile-settings-info">
                    <h3>Information</h3>
                    <div className="info-row">
                      <span>Freecash ID</span>
                      <span style={{color: "#10b981", cursor: "pointer"}}>44528929</span>
                    </div>
                    <div className="info-row">
                      <span>Referrer</span>
                      <span>-</span>
                    </div>
               
                    <div className="info-row">
                      <span>Date joined</span>
                      <span>{new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="profile-settings-options">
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
                      <span style={{color: "#10b981"}}>   {profile?.email}</span>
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
                          fontSize: "1rem",
                          cursor: "pointer",
                          transition: "background 0.2s"
                        }}
                        onClick={Logout}
                      >
                        Logout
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
          <div className="user-card">
            <div className="user-info">
              <div className="avatar">
                {loading ? (
                  <div style={{ width: 100, height: 100, background: "#222", borderRadius: "50%" }} />
                ) : (
                  <img
                    src={
                      profile?.image
                        ? profile.image
                        : "https://randomuser.me/api/portraits/men/32.jpg"
                    }
                    alt="User avatar"
                  />
                )}
              </div>
              <div className="user-details">
                <h2>{loading ? "..." : profile?.name}</h2>
                <p className="join-date">{loading ? "..." : profile?.email}</p>
              </div>
            </div>
          </div>

          {/* Stats card */}
          <div className="stats-card">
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
        <div className="tabs-section">
          <div className="tabs">
            <button
              className={activeTab === 'inProgress' ? 'active' : ''}
              onClick={() => handleTabChange('inProgress')}
            >
              Earnings in progress
            </button>
            <button
              className={activeTab === 'earnings' ? 'active' : ''}
              onClick={() => handleTabChange('earnings')}
            >
              Earnings
            </button>
            <button
              className={activeTab === 'withdrawals' ? 'active' : ''}
              onClick={() => handleTabChange('withdrawals')}
            >
              Withdrawals
            </button>
          </div>

          {/* Tab content */}
          <div className="tab-content">
            {activeTab === 'inProgress' && (
              <div className="no-offers">
                <div className="no-offers-icon">
                  <img src="https://img.icons8.com/fluency/96/null/empty-box.png" alt="Empty box" />
                </div>
                <p>You have not started any featured offers in the last year</p>
                <button className="start-earning-btn">
                  Start Earning <FaArrowRight />
                </button>
              </div>
            )}

            {activeTab === 'earnings' && (
              <div className="no-offers">
                <div className="no-offers-icon">
                  <img src="https://img.icons8.com/fluency/96/null/money-bag.png" alt="Money bag" />
                </div>
                <p>No earnings recorded yet</p>
                <button className="start-earning-btn">
                  Start Earning <FaArrowRight />
                </button>
              </div>
            )}

            {activeTab === 'withdrawals' && (
              <div className="no-offers">
                <div className="no-offers-icon">
                  <img src="https://img.icons8.com/fluency/96/null/withdrawal.png" alt="Withdrawal" />
                </div>
                <p>No withdrawals recorded</p>
                <button className="start-earning-btn">
                  Start Earning <FaArrowRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
      {/* إظهار FakeLead فقط إذا كان الزر مفعل */}
    </div>
  );
}