import React from 'react';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import SEOHead from '../../components/SEO/SEOHead';
import { seoConfig, structuredDataTemplates } from '../../components/SEO/seoConfig';
import { FaTrophy, FaMedal, FaGift, FaClock, FaUsers } from 'react-icons/fa';
import './Contest.css';

const Contest = () => {
  const activeContests = [
    {
      id: 1,
      title: "Weekly Earning Challenge",
      description: "Complete the most offers this week and win big cash prizes!",
      prize: "$500",
      participants: 1247,
      timeLeft: "3 days",
      type: "weekly",
      icon: <FaTrophy />
    },
    {
      id: 2,
      title: "Survey Master Contest",
      description: "Complete 50 surveys this month to win exclusive rewards.",
      prize: "$250",
      participants: 892,
      timeLeft: "12 days",
      type: "monthly",
      icon: <FaMedal />
    },
    {
      id: 3,
      title: "Referral Bonus Event",
      description: "Refer 10 friends this month and get a special bonus!",
      prize: "$100",
      participants: 456,
      timeLeft: "18 days",
      type: "special",
      icon: <FaGift />
    }
  ];

  const leaderboard = [
    { rank: 1, username: "EarnMaster2024", earnings: "$1,247", badge: "🥇" },
    { rank: 2, username: "CashHunter", earnings: "$1,156", badge: "🥈" },
    { rank: 3, username: "SurveyKing", earnings: "$987", badge: "🥉" },
    { rank: 4, username: "OfferPro", earnings: "$876", badge: "" },
    { rank: 5, username: "MoneyMaker", earnings: "$743", badge: "" }
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Contest", url: "/contest" }
  ];

  const structuredData = [
    structuredDataTemplates.website,
    structuredDataTemplates.breadcrumbList(breadcrumbs)
  ];

  return (
    <div className="Contest">
      <SEOHead 
        {...seoConfig.contest}
        structuredData={structuredData}
      />
      
      <NavBar />
      
      <div className="container">
        <div className="contest-header">
          <h1>DumBucks Contests</h1>
          <p>Compete with other users and win amazing cash prizes!</p>
        </div>

        <div className="active-contests">
          <h2>Active Contests</h2>
          <div className="contests-grid">
            {activeContests.map(contest => (
              <div key={contest.id} className={`contest-card ${contest.type}`}>
                <div className="contest-icon">
                  {contest.icon}
                </div>
                <h3>{contest.title}</h3>
                <p>{contest.description}</p>
                
                <div className="contest-stats">
                  <div className="stat">
                    <FaGift />
                    <span>Prize: {contest.prize}</span>
                  </div>
                  <div className="stat">
                    <FaUsers />
                    <span>{contest.participants} participants</span>
                  </div>
                  <div className="stat">
                    <FaClock />
                    <span>{contest.timeLeft} left</span>
                  </div>
                </div>
                
                <button className="join-contest-btn">Join Contest</button>
              </div>
            ))}
          </div>
        </div>

        <div className="leaderboard-section">
          <h2>Weekly Leaderboard</h2>
          <div className="leaderboard">
            <div className="leaderboard-header">
              <span>Rank</span>
              <span>User</span>
              <span>Earnings</span>
            </div>
            
            {leaderboard.map(user => (
              <div key={user.rank} className="leaderboard-row">
                <div className="rank">
                  {user.badge && <span className="badge">{user.badge}</span>}
                  #{user.rank}
                </div>
                <div className="username">{user.username}</div>
                <div className="earnings">{user.earnings}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="contest-rules">
          <h2>Contest Rules</h2>
          <div className="rules-grid">
            <div className="rule-card">
              <h3>Eligibility</h3>
              <p>All verified DumBucks members can participate in contests. Account must be in good standing.</p>
            </div>
            <div className="rule-card">
              <h3>Fair Play</h3>
              <p>Any fraudulent activity or cheating will result in immediate disqualification and account suspension.</p>
            </div>
            <div className="rule-card">
              <h3>Prizes</h3>
              <p>Prizes are awarded within 48 hours of contest completion. Winners will be notified via email.</p>
            </div>
            <div className="rule-card">
              <h3>Updates</h3>
              <p>Contest rules and prizes may be updated. Check this page regularly for the latest information.</p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contest;
