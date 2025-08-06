import React, { useState, useEffect } from 'react';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import { FaShieldAlt, FaUserShield, FaLock, FaEye, FaDatabase, FaCookieBite } from 'react-icons/fa';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';
import './Privacy.css';

export default function Privacy() {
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

  return (
    <div className="privacy">
      <NavBar />
      
      {/* Hero Section */}
      <section className="privacy-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Privacy <span>Policy</span></h1>
            <p>Last updated: December 2024</p>
            <div className="privacy-intro">
              <FaShieldAlt size={60} />
              <p>Your privacy is important to us. This policy explains how we collect, use, and protect your information.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="privacy-content">
        <div className="container">
          <div className="privacy-sections">
            
            <div className="privacy-section">
              <div className="section-header">
                <FaDatabase />
                <h2>1. Information We Collect</h2>
              </div>
              <div className="section-content">
                <p>We collect information you provide directly to us, such as when you create an account, complete offers, or contact us.</p>
                <ul>
                  <li>Personal information (name, email address, date of birth)</li>
                  <li>Account information (username, password, preferences)</li>
                  <li>Payment information (for cashouts)</li>
                  <li>Communication data (support messages, feedback)</li>
                  <li>Usage data (offers completed, earnings, activity logs)</li>
                </ul>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-header">
                <FaEye />
                <h2>2. How We Use Your Information</h2>
              </div>
              <div className="section-content">
                <p>We use the information we collect to:</p>
                <ul>
                  <li>Provide and maintain our services</li>
                  <li>Process transactions and send payments</li>
                  <li>Communicate with you about your account</li>
                  <li>Improve our platform and user experience</li>
                  <li>Prevent fraud and ensure security</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-header">
                <FaUserShield />
                <h2>3. Information Sharing</h2>
              </div>
              <div className="section-content">
                <p>We do not sell, trade, or rent your personal information to third parties. We may share information in these limited circumstances:</p>
                <ul>
                  <li>With offer providers to verify completion (anonymized data only)</li>
                  <li>With payment processors for cashout transactions</li>
                  <li>With service providers who assist our operations</li>
                  <li>When required by law or to protect our rights</li>
                  <li>In connection with a business transfer or merger</li>
                </ul>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-header">
                <FaCookieBite />
                <h2>4. Cookies and Tracking</h2>
              </div>
              <div className="section-content">
                <p>We use cookies and similar technologies to:</p>
                <ul>
                  <li>Remember your preferences and settings</li>
                  <li>Analyze site usage and improve performance</li>
                  <li>Provide personalized content and offers</li>
                  <li>Ensure security and prevent fraud</li>
                </ul>
                <p>You can control cookie settings through your browser preferences.</p>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-header">
                <FaLock />
                <h2>5. Data Security</h2>
              </div>
              <div className="section-content">
                <p>We implement appropriate security measures to protect your information:</p>
                <ul>
                  <li>Encryption of sensitive data in transit and at rest</li>
                  <li>Regular security audits and monitoring</li>
                  <li>Access controls and authentication requirements</li>
                  <li>Secure data centers and infrastructure</li>
                  <li>Employee training on data protection</li>
                </ul>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-header">
                <FaUserShield />
                <h2>6. Your Rights</h2>
              </div>
              <div className="section-content">
                <p>You have the right to:</p>
                <ul>
                  <li>Access and review your personal information</li>
                  <li>Correct inaccurate or incomplete data</li>
                  <li>Delete your account and associated data</li>
                  <li>Opt out of marketing communications</li>
                  <li>Request data portability</li>
                  <li>Object to certain data processing activities</li>
                </ul>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-header">
                <FaDatabase />
                <h2>7. Data Retention</h2>
              </div>
              <div className="section-content">
                <p>We retain your information for as long as necessary to:</p>
                <ul>
                  <li>Provide our services to you</li>
                  <li>Comply with legal obligations</li>
                  <li>Resolve disputes and enforce agreements</li>
                  <li>Prevent fraud and abuse</li>
                </ul>
                <p>You may request deletion of your account at any time.</p>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-header">
                <FaShieldAlt />
                <h2>8. Contact Us</h2>
              </div>
              <div className="section-content">
                <p>If you have questions about this privacy policy or our data practices, please contact us:</p>
                <ul>
                  <li>Email: privacy@dumbucks.com</li>
                  <li>Support: support@dumbucks.com</li>
                  <li>Address: DumBucks Privacy Team</li>
                </ul>
              </div>
            </div>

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
