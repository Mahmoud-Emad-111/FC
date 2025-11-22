import React, { useState, useEffect, useCallback } from 'react';
import NavBar from '../NavBar/NavBar'
import Hero from '../Hero/Hero'
import offer1 from '../../Assets/offers/offer1.png';
import offer2 from '../../Assets/offers/offer2.png';
import offer3 from '../../Assets/offers/offer3.png';
import OfferCart from '../OfferCart/OfferCart';
import SignUpHero from '../SingnUpHero/SingnUpHero';
import './Home.css';
import Banner from '../Banner/Banner';
import About from '../About/About';
import BestCart from '../BestCart/BestCart';
import AboutBanner from '../AboutBanner/AboutBanner';
import Slider from '../Slider/Slider';
import Live from '../Live/Live';
import Footer from '../Footer/Footer';
import { useAuth } from '../../contexts/AuthContext';
import SEOHead from '../../components/SEO/SEOHead';
import { seoConfig, structuredDataTemplates } from '../../components/SEO/seoConfig';
import https from '../https';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';
import SignIn from '../SignIn/SignIn';
import Trustpilot from '../Trustpilot/Trustpilot';
import AboutSlider from '../AboutSlider/AboutSlider';
import AskedHome from '../AskedHome/AskedHome';
import HomeVideo from '../HomeVideo/HomeVideo';
import { useParams } from "react-router-dom";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [oauthError, setOauthError] = useState('');
  const [errorChecked, setErrorChecked] = useState(false);

  // إضافة حالة نافذة تسجيل الدخول
  const [showSignIn, setShowSignIn] = useState(false);
  const toggleSignIn = () => setShowSignIn(v => !v);

  // Modal state
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: '',
    title: '',
    message: '',
    onClose: null
  });

  const { id } = useParams();
  // console.log('🚀 Route param id:', id);
  localStorage.setItem('referral_id', id || '');
   

  // Setup modal handler
  useEffect(() => {
  
    const showModal = (modalData) => {
      // console.log('🎯 showModal called with:', modalData);
      setModalState({
        isOpen: true,
        ...modalData
      });
    };

    console.log('✅ showModal type:', typeof showModal);
    
    // تسجيل الـ modal handler
    setGlobalModalHandler(showModal);
    window.showAlertModal = showModal;
    console.log('🌍 window.showAlertModal registered:', typeof window.showAlertModal);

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

  const checkOAuthError = useCallback(() => {
    if (errorChecked) return;

    const urlParams = new URLSearchParams(window.location.search);
    const error = urlParams.get('error');

    if (error) {
      let errorMessage = '';
      switch (error) {
        case 'google_auth_failed':
          errorMessage = 'Google login failed, please try again';
          break;
        case 'facebook_auth_failed':
          errorMessage = 'Facebook login failed, please try again';
          break;
        case 'oauth_failed':
          errorMessage = 'Login failed, please try again';
          break;
        default:
          errorMessage = 'An error occurred, please try again';
      }

      setOauthError(errorMessage);

      // Clear URL parameters
      window.history.replaceState({}, document.title, window.location.pathname);

      // Clear error after 5 seconds
      setTimeout(() => setOauthError(''), 5000);
    }

    setErrorChecked(true);
  }, [errorChecked]);

  useEffect(() => {
    checkOAuthError();
  }, [checkOAuthError]);
  
  const items = [
    {
      image: offer1,
      title: "Mobile Game Testing",
      task: "Play new games", 
      price: "$25.50",
      rate: "4.8"
    },
    {
      image: offer2,
      title: "Survey Completion",
      task: "Answer questions",
      price: "$15.75",
      rate: "4.5"
    },
    {
      image: offer3,
      title: "App Review",
      task: "Test applications",
      price: "$32.20",
      rate: "4.9"
    }
  ];

  // Structured data for homepage
  const navigationItems = [
    { name: "Earn", url: "/earn" },
    { name: "Sign In", url: "/signin" },
    { name: "Sign Up", url: "/signup" },
    { name: "FAQ", url: "/faq" },
    { name: "Contest", url: "/contest" },
    { name: "Cashout", url: "/cashout" }
  ];

  const structuredData = [
    structuredDataTemplates.website,
    structuredDataTemplates.organization,
    {
      "@context": "https://schema.org",
      "@type": "SiteNavigationElement",
      "name": "Main Navigation",
      "url": "https://dumbucks.com",
      "hasPart": navigationItems.map(item => ({
        "@type": "SiteNavigationElement",
        "name": item.name,
        "url": `https://dumbucks.com${item.url}`
      }))
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const btn = document.querySelector('.primaryButtonHome');
      const signUpHero = document.querySelector('.SingnUpHero');
      const signUpButton = document.querySelector('.SingnUpHero .primaryButton');

      if (btn && signUpHero && signUpButton) {
        const btnRect = btn.getBoundingClientRect();
        const signUpButtonRect = signUpButton.getBoundingClientRect();
        const signUpHeroRect = signUpHero.getBoundingClientRect();

        // عندما يقترب .primaryButtonHome جداً من .SingnUpHero .primaryButton
        const distance = Math.abs(btnRect.bottom - signUpButtonRect.top);

        if (distance < 10 && signUpHeroRect.top < window.innerHeight) {
          // إخفاء الزر عندما يقترب جداً
          btn.classList.add('ButtonHomeDisable');
        } else if (signUpHeroRect.bottom < 0) {
          // إظهار الزر بعد تجاوز .SingnUpHero تماماً
          btn.classList.remove('ButtonHomeDisable');
        } else if (signUpHeroRect.top > window.innerHeight) {
          // إظهار الزر عندما يكون .SingnUpHero بعيد (في البداية)
          btn.classList.remove('ButtonHomeDisable');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className='Home'>
        <SEOHead
          {...seoConfig.home}
          structuredData={structuredData}
        />
        <NavBar toggleSignIn={toggleSignIn} />
        {oauthError && (
          <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: '#f8d7da',
            color: '#721c24',
            padding: '15px 20px',
            borderRadius: '8px',
            border: '1px solid #f5c6cb',
            zIndex: 9999,
            maxWidth: '400px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            ❌ {oauthError}
          </div>
        )}
        <div className="container">
            <Hero/>
              <div className='home_content'>
        {isAuthenticated ? (
             ''

        ):<button
                type="button"
                className='primaryButtonHome'
                onClick={toggleSignIn}
              >
                Start earning now
              </button>}
           
                  <div className='OfferCartSection'>

                    <div className="items">
                      {
                        items.map( (item, index) => (
                          <div key={index} className={index===1 ? 'offerScale' :'home_content_item' }>
                                  <OfferCart image={item.image} name={item.title}  task={item.task} price={item.price} rate={item.rate}/>
                              </div>
                          ))
                        }
                    </div>
                      <Trustpilot />
              

                    </div>
                    <div className="ratingStar">
                      
                    </div>
                  
                    {!isAuthenticated && (
                      <div className='home_content_signup'>
                        <SignUpHero/>
                      </div>
                    )}

                </div>
                <br />
                <br />
                <br />
                <Banner/>
                <br />
                <br />
                <br />
                <About/>
                <br />
                <br />
                <BestCart/>
                <br />
                <br />
                <br />
                <AboutBanner/>
                <br />
                <br />

        </div>
                <Slider/>
                <br />
                <br />
                <AboutSlider/>
                <br />
                <br />
                <br />
                <AskedHome />
                <div className="container">
                <Live/>
                <br />
                <br />
                <div style={{ marginTop: 36 }} className='sec_video'>
              <HomeVideo />
              <button
                type="button"
                className='videoButtonHome'
                onClick={toggleSignIn}
              >
                Start earning now
              </button>
                <br />
               <br />
            </div>
             
               <br />
               <br />
               <br />
               <br />
                <br />
                </div>
                <Footer/>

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
      {showSignIn && <SignIn toggleSignIn={toggleSignIn} />}
    </div>
  )
}
