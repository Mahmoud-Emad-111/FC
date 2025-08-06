import React, { useState, useEffect } from 'react';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import { FaUsers, FaGlobe, FaShieldAlt, FaRocket, FaHeart, FaStar } from 'react-icons/fa';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';
import './AboutUs.css';

export default function AboutUs() {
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
    const showModal = (modalData) => {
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

  const stats = [
    { icon: <FaUsers />, number: '50,000+', label: 'Active Users' },
    { icon: <FaGlobe />, number: '100+', label: 'Countries' },
    { icon: <FaShieldAlt />, number: '99.9%', label: 'Uptime' },
    { icon: <FaRocket />, number: '$2M+', label: 'Paid Out' }
  ];

  const values = [
    {
      icon: <FaHeart />,
      title: 'User First',
      description: 'Everything we do is designed with our users in mind. Your success is our success.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Trust & Security',
      description: 'We maintain the highest standards of security and transparency in all our operations.'
    },
    {
      icon: <FaStar />,
      title: 'Quality',
      description: 'We partner only with reputable advertisers to ensure high-quality offers and fair rewards.'
    }
  ];

  return (
    <div className="about-us">
      <NavBar />
      
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1>About <span>DumBucks</span></h1>
            <p>The leading platform for earning money online through offers, surveys, and tasks. Join millions of users worldwide who trust DumBucks for their online earning needs.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2020, DumBucks was born from a simple idea: everyone should have the opportunity to earn money online in a safe, reliable, and rewarding way.
              </p>
              <p>
                What started as a small project has grown into one of the most trusted platforms in the industry, serving users across the globe with thousands of earning opportunities every day.
              </p>
              <p>
                Today, we're proud to have paid out over $2 million to our users and continue to expand our offerings to provide even more ways to earn.
              </p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <FaRocket size={80} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2>Our Values</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      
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