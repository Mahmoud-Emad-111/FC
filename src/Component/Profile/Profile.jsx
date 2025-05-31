import React, { useState } from 'react';
import { FaCog, FaArrowRight, FaCoins, FaUsers, FaMoneyBillWave, FaChartLine } from 'react-icons/fa';
import './Profile.css';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import ProfileCart from '../ProfileCart/ProfileCart';

export default function Profile() {
  // State to track active tab
  const [activeTab, setActiveTab] = useState('inProgress');

  // Function to change active tab
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  const cartItmes=[
    {
        title:"Total Earnings",
        number:"$0",
        icon:<FaMoneyBillWave />,

    },
    {
        title:"Completed Offers",
        number:"0",
        icon:<FaCoins />,

    },
    {
        title:"Users Referred",
        number:"0",
        icon:<FaUsers />,

    },
    {
        title:"Earnings Last 30 Days",
        number:"$0",
        icon:<FaChartLine />,

    },
  ]
  return (
    <div className="profile-page">
        <NavBar/>
      <div className="container" style={{paddingTop:"100px"}}>
        {/* Settings button */}
        <div className="settings-button">
          <button>
             <FaCog />
          </button>
        </div>

        {/* Top section */}
        <div className="top-section">
          {/* User card */}
          <div className="user-card">
            <div className="user-info">
              <div className="avatar">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User avatar" />
              </div>
              <div className="user-details">
                <h2>Mahmoud</h2>
                <p className="join-date">Joined 7D ago</p>
                <div className="level-info">
                  <div className="level-header">
                    <span>Level 0</span>
                    <span>1000 coins to level up</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: '10%' }}></div>
                  </div>
                </div>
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
      <Footer/>
    </div>
  );
}