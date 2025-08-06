import React, { useState, useEffect } from 'react';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import { FaCookieBite, FaShieldAlt, FaCog, FaChartBar, FaUserShield, FaToggleOn } from 'react-icons/fa';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';
import './Cookies.css';

export default function Cookies() {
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

  const cookieTypes = [
    {
      icon: <FaShieldAlt />,
      title: "Essential Cookies",
      description: "Required for basic site functionality and security",
      examples: ["Authentication", "Security", "Site preferences"]
    },
    {
      icon: <FaChartBar />,
      title: "Analytics Cookies",
      description: "Help us understand how visitors use our website",
      examples: ["Page views", "User behavior", "Performance metrics"]
    },
    {
      icon: <FaCog />,
      title: "Functional Cookies",
      description: "Enable enhanced functionality and personalization",
      examples: ["Language preferences", "Region settings", "User interface"]
    }
  ];

  return (
    <div className="cookies">
      <NavBar />
      
      {/* Hero Section */}
      <section className="cookies-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Cookie <span>Policy</span></h1>
            <p>Last updated: December 2024</p>
            <div className="cookies-intro">
              <FaCookieBite size={60} />
              <p>Learn about how we use cookies to improve your experience on DumBucks</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cookie Types */}
      <section className="cookie-types">
        <div className="container">
          <h2>Types of Cookies We Use</h2>
          <div className="types-grid">
            {cookieTypes.map((type, index) => (
              <div key={index} className="type-card">
                <div className="type-icon">{type.icon}</div>
                <h3>{type.title}</h3>
                <p>{type.description}</p>
                <div className="examples">
                  <h4>Examples:</h4>
                  <ul>
                    {type.examples.map((example, i) => (
                      <li key={i}>{example}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cookie Content */}
      <section className="cookies-content">
        <div className="container">
          <div className="cookies-sections">
            
            <div className="cookies-section">
              <div className="section-header">
                <FaCookieBite />
                <h2>1. What Are Cookies?</h2>
              </div>
              <div className="section-content">
                <p>Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and analyzing how you use our site.</p>
                <p>Cookies cannot harm your device and do not contain any personal information that can identify you directly.</p>
              </div>
            </div>

            <div className="cookies-section">
              <div className="section-header">
                <FaUserShield />
                <h2>2. How We Use Cookies</h2>
              </div>
              <div className="section-content">
                <p>We use cookies for several purposes:</p>
                <ul>
                  <li>To keep you logged in to your account</li>
                  <li>To remember your preferences and settings</li>
                  <li>To analyze website traffic and usage patterns</li>
                  <li>To improve our website performance</li>
                  <li>To prevent fraud and ensure security</li>
                  <li>To provide personalized content and offers</li>
                </ul>
              </div>
            </div>

            <div className="cookies-section">
              <div className="section-header">
                <FaToggleOn />
                <h2>3. Managing Your Cookie Preferences</h2>
              </div>
              <div className="section-content">
                <p>You have control over cookies and can manage them in several ways:</p>
                <ul>
                  <li>Browser settings: Most browsers allow you to control cookies through their settings</li>
                  <li>Cookie preferences: Use our cookie preference center to customize your choices</li>
                  <li>Opt-out tools: Use industry opt-out tools for advertising cookies</li>
                  <li>Clear cookies: Delete existing cookies from your browser</li>
                </ul>
                <p><strong>Note:</strong> Disabling essential cookies may affect website functionality.</p>
              </div>
            </div>

            <div className="cookies-section">
              <div className="section-header">
                <FaShieldAlt />
                <h2>4. Third-Party Cookies</h2>
              </div>
              <div className="section-content">
                <p>We may use third-party services that set their own cookies:</p>
                <ul>
                  <li>Google Analytics for website analytics</li>
                  <li>Payment processors for secure transactions</li>
                  <li>Offer providers for tracking completions</li>
                  <li>Social media platforms for sharing features</li>
                </ul>
                <p>These third parties have their own privacy policies and cookie practices.</p>
              </div>
            </div>

            <div className="cookies-section">
              <div className="section-header">
                <FaCog />
                <h2>5. Cookie Retention</h2>
              </div>
              <div className="section-content">
                <p>Different cookies have different lifespans:</p>
                <ul>
                  <li><strong>Session cookies:</strong> Deleted when you close your browser</li>
                  <li><strong>Persistent cookies:</strong> Remain until they expire or you delete them</li>
                  <li><strong>Essential cookies:</strong> Typically last for the duration of your session</li>
                  <li><strong>Analytics cookies:</strong> Usually expire after 2 years</li>
                </ul>
              </div>
            </div>

            <div className="cookies-section">
              <div className="section-header">
                <FaUserShield />
                <h2>6. Contact Us</h2>
              </div>
              <div className="section-content">
                <p>If you have questions about our cookie policy, please contact us:</p>
                <ul>
                  <li>Email: privacy@dumbucks.com</li>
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
