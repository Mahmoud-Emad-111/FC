import React, { useState, useEffect } from 'react';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import { FaShieldAlt, FaUserCheck, FaExclamationTriangle, FaGavel } from 'react-icons/fa';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';
import './Terms.css';

export default function Terms() {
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
    <div className="terms">
      <NavBar />
      
      {/* Hero Section */}
      <section className="terms-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Terms of <span>Service</span></h1>
            <p>Last updated: December 2024</p>
            <div className="terms-intro">
              <FaGavel size={60} />
              <p>Please read these terms carefully before using our service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="terms-content">
        <div className="container">
          <div className="terms-sections">
            
            <div className="terms-section">
              <div className="section-header">
                <FaUserCheck />
                <h2>1. Acceptance of Terms</h2>
              </div>
              <div className="section-content">
                <p>By accessing and using DumBucks, you accept and agree to be bound by the terms and provision of this agreement.</p>
                <ul>
                  <li>You must be at least 18 years old to use our service</li>
                  <li>You agree to provide accurate and complete information</li>
                  <li>You are responsible for maintaining the confidentiality of your account</li>
                </ul>
              </div>
            </div>

            <div className="terms-section">
              <div className="section-header">
                <FaShieldAlt />
                <h2>2. User Responsibilities</h2>
              </div>
              <div className="section-content">
                <p>As a user of DumBucks, you agree to:</p>
                <ul>
                  <li>Provide truthful and accurate information when completing offers</li>
                  <li>Not use automated tools, bots, or scripts</li>
                  <li>Not create multiple accounts</li>
                  <li>Not engage in fraudulent activities</li>
                  <li>Respect the terms of third-party offer providers</li>
                </ul>
              </div>
            </div>

            <div className="terms-section">
              <div className="section-header">
                <FaExclamationTriangle />
                <h2>3. Prohibited Activities</h2>
              </div>
              <div className="section-content">
                <p>The following activities are strictly prohibited:</p>
                <ul>
                  <li>Using VPNs or proxy servers to manipulate location</li>
                  <li>Sharing account credentials with others</li>
                  <li>Attempting to manipulate or exploit our reward system</li>
                  <li>Harassing other users or our support team</li>
                  <li>Violating any applicable laws or regulations</li>
                </ul>
              </div>
            </div>

            <div className="terms-section">
              <div className="section-header">
                <FaGavel />
                <h2>4. Account Termination</h2>
              </div>
              <div className="section-content">
                <p>We reserve the right to suspend or terminate accounts that:</p>
                <ul>
                  <li>Violate these terms of service</li>
                  <li>Engage in fraudulent activities</li>
                  <li>Show suspicious or unusual activity patterns</li>
                  <li>Fail to respond to verification requests</li>
                </ul>
                <p>Terminated accounts forfeit all pending rewards and cannot be reinstated.</p>
              </div>
            </div>

            <div className="terms-section">
              <div className="section-header">
                <FaShieldAlt />
                <h2>5. Rewards and Payments</h2>
              </div>
              <div className="section-content">
                <p>Regarding rewards and payments:</p>
                <ul>
                  <li>Rewards are credited after successful completion and verification of offers</li>
                  <li>Minimum payout thresholds apply</li>
                  <li>Processing times may vary by payment method</li>
                  <li>We reserve the right to verify completion before crediting rewards</li>
                  <li>Fraudulent completions will result in reward forfeiture</li>
                </ul>
              </div>
            </div>

            <div className="terms-section">
              <div className="section-header">
                <FaExclamationTriangle />
                <h2>6. Disclaimer</h2>
              </div>
              <div className="section-content">
                <p>DumBucks is provided "as is" without warranties of any kind. We do not guarantee:</p>
                <ul>
                  <li>Continuous availability of the service</li>
                  <li>Specific earning amounts or opportunities</li>
                  <li>Compatibility with all devices or browsers</li>
                  <li>Error-free operation</li>
                </ul>
              </div>
            </div>

            <div className="terms-section">
              <div className="section-header">
                <FaGavel />
                <h2>7. Changes to Terms</h2>
              </div>
              <div className="section-content">
                <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Continued use of the service constitutes acceptance of modified terms.</p>
              </div>
            </div>

            <div className="terms-section">
              <div className="section-header">
                <FaShieldAlt />
                <h2>8. Contact Information</h2>
              </div>
              <div className="section-content">
                <p>If you have questions about these terms, please contact us:</p>
                <ul>
                  <li>Email: legal@dumbucks.com</li>
                  <li>Support: support@dumbucks.com</li>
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