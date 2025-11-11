import React, { useState, useEffect } from 'react';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import { FaApple, FaCheck, FaPlay } from 'react-icons/fa';
import { IoMdInformation } from 'react-icons/io';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import './MyOffers.css';
import https from '../https';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';

export default function MyOffers() {
  const [offers, setOffers] = useState([]);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [loading, setLoading] = useState(true);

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
    console.log('🚀 MyOffers.jsx - Setting up modal handlers...');
    
    const showModal = (modalData) => {
      console.log('🎯 MyOffers showModal called with:', modalData);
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

  // جلب عروض المستخدم
  useEffect(() => {
    const fetchOffers = async () => {
      try {
        setLoading(true);
        // استخدام الـ endpoint الصحيح
        const response = await https.get('/Offers/my-offers');
        
        if (response.data && response.data.length > 0) {
          // تحويل البيانات لتتناسب مع الشكل المطلوب
          const formattedOffers = response.data.map(offer => ({
            id: offer.id ?? offer.offer_id ?? offer.id,
            name: offer.name,
            image_url: offer.image_url,
            description: offer.description,
            payout: offer.payout_cents,
            platform: offer.platform || "All",
            // استخدم خطوات الإكمال القادمة من الـ API إن وُجدت
            completed_steps: offer.completed_steps ?? [],
            total_steps: offer.total_steps,
            events: (offer.events || []).map(event => ({
              id: event.id ?? event.event_id ?? event.id,
              name: event.name,
              payout: event.payout,
              // اعتمد أولاً على event.completed من السيرفر، وإلا فحصّل من status
              completed: typeof event.completed !== 'undefined' ? !!event.completed : (event.status === 1 || event.status === true)
            }))
          }));
          
          setOffers(formattedOffers);
          setSelectedOffer(formattedOffers[0]);
        } else {
          // استخدام البيانات الوهمية إذا لم تكن هناك عروض
          setOffers([]);
          setSelectedOffer(null);
        }
      } catch (error) {
        console.error('حدث خطأ أثناء جلب العروض:', error);
        // استخدام البيانات الوهمية في حالة فشل الـ API
        setOffers([]);
        setSelectedOffer(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  // حساب نسبة التقدم (حقيقي): من completed_steps/total_steps أو من events.completed
  const calculateProgress = (offer) => {
    if (!offer) return 0;
    if (Array.isArray(offer.completed_steps) && Number(offer.total_steps) > 0) {
      return Math.round((offer.completed_steps.length / offer.total_steps) * 100);
    }
    // Fallback: حساب من قائمة الأحداث
    const events = Array.isArray(offer.events) ? offer.events : [];
    if (events.length === 0) return 0;
    const done = events.filter(ev => ev && (ev.completed === true || ev.status === 1)).length;
    return Math.round((done / events.length) * 100);
  };

  // لون البار حسب النسبة: من أحمر (0%) إلى أخضر (100%)
  const getProgressColors = (percent) => {
    const p = Math.max(0, Math.min(100, Number(percent) || 0));
    const hue = Math.round((p / 100) * 120); // 0=red .. 120=green
    return {
      bar: `hsl(${hue}, 70%, 45%)`,
      track: `hsla(${hue}, 70%, 45%, 0.25)`
    };
  };

  // تنسيق العملة
  const formatCurrency = (cents) => {
    return "$" + cents; // تعديل لتناسب قيمة العملة في الـ API
  };

   // مصفوفة للـ skeleton أثناء التحميل
    const skeletonArray = Array(3).fill(0);
  
    // Split events into pending and completed for rendering
    const pendingEvents = (selectedOffer?.events || []).filter(ev => !ev.completed);
    const completedEvents = (selectedOffer?.events || []).filter(ev => ev.completed);
  
    return (
    <div className="my-offers">
      <NavBar />
      <div className="container">
        <div className="my-offers-header">
          <h1>My Offers</h1>
          <p>Track your progress and complete offers to earn rewards</p>
        </div>

        <div className="my-offers-content">
          {/* قسم قائمة العروض */}
          <div className="offers-list-section">
            <h2>Active Offers</h2>
            <div className="offers-list">
              {loading ? (
                skeletonArray.map((_, idx) => (
                  <div key={idx} className="offer-item skeleton">
                    <Skeleton height={80} width={80} borderRadius={12} highlightColor='#141524' baseColor="#252539" />
                    <div className="offer-item-details">
                      <Skeleton width={120} height={20} highlightColor='#141524' baseColor="#252539" />
                      <Skeleton width={80} height={16} highlightColor='#141524' baseColor="#252539" />
                    </div>
                  </div>
                ))
              ) : offers.length > 0 ? (
                offers.map((offer) => (
                  <div 
                    key={offer.id} 
                    className={`offer-item  ${selectedOffer && selectedOffer.id === offer.id ? 'selected' : ''}`}
                    onClick={() => setSelectedOffer(offer)}
                  >
                    <div className="offer-item-image">
                      <img src={offer.image_url} alt={offer.name} />
                      <div className="progress-bar">
                        <div 
                          className="progress" 
                          style={{ width: `${calculateProgress(offer)}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="offer-item-details">
                      <h3>{offer.name}</h3>
                      <p>{formatCurrency(offer.payout)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-offers">
                  <p>No active offers found. Check back later!</p>
                </div>
              )}
            </div>
          </div>

          {/* تفاصيل العرض المحدد */}
          {selectedOffer && (
            <div className="selected-offer-section cart_dark_model">
              <div className="selected-offer-header" style={{ backgroundImage: `url(${selectedOffer.image_url})` }}>
                <div className="overlay"></div>
                <div className="platform-badge">
                  {selectedOffer.platform === "iOS" ? <FaApple /> : null} {selectedOffer.platform}
                </div>
                <div className="selected-offer-image">
                  <img src={selectedOffer.image_url} alt={selectedOffer.name} />
                </div>
                <div className="selected-offer-info">
                  <h2>{selectedOffer.name}</h2>
                  <p>{selectedOffer.description}</p>
                  <div className="reward-info">
                    <span className="total-reward">{formatCurrency(selectedOffer.payout)}</span>
                    <span className="reward-details">
                      <IoMdInformation /> Reward Details
                    </span>
                  </div>
                  <a href="#" className="play-button">
                    <FaPlay /> Play & Earn
                  </a>
                </div>
              </div>

              {/* قائمة المكافآت */}
              {selectedOffer.events && selectedOffer.events.length > 0 ? (
                <div className="rewards-list">
                  <h3>Reward Steps</h3>
                  {/* <div className="rewards-progress">
                    <div
                      className="progress-bar"
                      style={{
                        backgroundColor: getProgressColors(calculateProgress(selectedOffer)).track
                      }}
                    >
                      <div
                        className="progress"
                        style={{
                          width: `${calculateProgress(selectedOffer)}%`,
                          background: getProgressColors(calculateProgress(selectedOffer)).bar
                        }}
                      ></div>
                    </div>
                    <span>{calculateProgress(selectedOffer)}% Complete</span>
                  </div> */}
                  <div className="rewards-items">
                    {pendingEvents.map((event) => (
                      <div key={event.id} className={`reward-item  ${event.completed ? 'completed' : ''}`}>
                        <div className="reward-amount">{formatCurrency(event.payout)}</div>
                        <div className="reward-description">{event.name}</div>
                        <div className="reward-status">
                          {event.completed ? <FaCheck className="check-icon" /> : null}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Completed or Expired section */}
                  {completedEvents.length > 0 && (
                    <>
                      <h3>Completed or Expired</h3>
                      <div className="rewards-items">
                        {completedEvents.map((event) => (
                          <div key={`completed-${event.id}`} className="reward-item completed">
                            <div className="reward-amount">{formatCurrency(event.payout)}</div>
                            <div className="reward-description">{event.name}</div>
                            <div className="reward-status">
                              <FaCheck className="check-icon" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="rewards-list">
                  <h3>Reward Information</h3>
                  <p>This offer has a single reward of {formatCurrency(selectedOffer.payout)}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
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
