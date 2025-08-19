import React, { useEffect, useState } from 'react'
import NavBar from '../NavBar/NavBar'
import { DiAndroid } from 'react-icons/di'
import { FaApple, FaChevronLeft, FaChevronRight, FaFire, FaStar } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { IoIosDesktop, IoMdSearch } from 'react-icons/io'
import './Offers.css';
import OfferCart from '../OfferCart/OfferCart'
import Footer from '../Footer/Footer'
import https from '../https'
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';

export default function Offers() {
  const [sort, setSort] = useState('highest');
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
    console.log('🚀 Offers.jsx - Setting up modal handlers...');
    
    const showModal = (modalData) => {
      console.log('🎯 Offers showModal called with:', modalData);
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

  useEffect(() => {
    const getDeviceInfo = () => {
      const userAgent = navigator.userAgent;
      const platform = navigator.platform || "Unknown";
      const device_type = /Mobi|Android/i.test(userAgent) ? "mobile" : "desktop";
      
      // تحسين detection للـ device_os
      let device_os = platform.toLowerCase();
      
      // تحويل القيم المختلفة لقيم موحدة
      if (device_os.includes('win')) {
        device_os = 'windows';
      } else if (platform.includes('Mac') || platform.includes('iPhone') || platform.includes('iPad')) {
        device_os = 'macosx';
      } else if (platform.includes('Linux')) {
        device_os = 'linux';
      } else if (/Android/i.test(userAgent)) {
        device_os = 'android';
      }
      
      return {
        device_type,
        device_name: platform,
        device_os,
        user_agent: userAgent
      };
    };

    const getLocationInfo = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        if (!res.ok) throw new Error("Failed to fetch location");
        const data = await res.json();
        return {
          country_code: data.country_code || "",
          ip: data.ip || ""
        };
      } catch {
        return { country_code: "", ip: "" };
      }
    };

    const sendDeviceData = async () => {
      setLoading(true);
      const device = getDeviceInfo();
      const location = await getLocationInfo();
      const payload = { ...device, ...location };

      try {
        const res = await https.post('/Offers/Get', payload);
        setOffers(res.data.data || []);
      } catch (err) {
        setOffers([]);
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    sendDeviceData();
  }, []);

  // Helper to render rating stars
  const renderStars = (rate) => {
    const fullStars = Math.floor(rate);
    const halfStar = rate % 1 >= 0.5;
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star">&#9733;</span>);
    }
    if (halfStar) {
      stars.push(<span key="half" className="star">&#9733;</span>);
    }
    return stars;
  };

  // Skeleton array for loading state
  const skeletonArray = Array(12).fill(0);

  return (
    <div className='Offers'>
      <NavBar />
      <div className="container">
        {/* <div className="head">
          <div className="system-filter">
            <div className="text">
              <h3>Earn</h3>
              <span>on</span>
            </div>
            <div className="item">
              <label htmlFor="android"><DiAndroid /> Android</label>
              <input type="checkbox" id='android' defaultChecked className="custom-checkbox" name='Android' />
            </div>
            <div className="item">
              <label htmlFor="ios"><FaApple /> iOS</label>
              <input type="checkbox" id='ios' defaultChecked className="custom-checkbox" name='iOS' />
            </div>
            <div className="item">
              <label htmlFor="Desktop"><IoIosDesktop /> Desktop</label>
              <input type="checkbox" id='Desktop' defaultChecked className="custom-checkbox" name='Desktop' />
            </div>
            <div className="itemSearch">
              <input type="text" placeholder='Search' />
              <button><IoMdSearch /></button>
            </div>
          </div>
          <div className="Sort">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="sort-select"
            >
              <option value="highest">Highest Reward</option>
              <option value="lowest">Lowest Reward</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div> */}

        <div className="offers-content">
          {loading ? (
            skeletonArray.map((_, idx) => (
              <div key={idx} className="cursor-pointer">
                  <Skeleton height={220} width={145} borderRadius={16} highlightColor='#141524'  baseColor="#252539" />
                <div style={{ marginTop: 1 }}>
                  <Skeleton width={80} height={18}  highlightColor='#141524'  baseColor="#252539" />
                  <Skeleton width={60} height={14} style={{ marginTop: 1 }}  highlightColor='#141524'  baseColor="#252539" />
                </div>
              </div>
            ))
          ) : (
            offers.map((item, index) => (
              <div key={index} onClick={() => setSelectedOffer(item)} className="cursor-pointer">
                <OfferCart
                  className="offerItem"
                  image={item.image_url}
                  name={item.name}
price={item.payout ? `$${(item.payout / 100).toFixed(2)}` : ""}
                  task={item.categories}
                  rate={item.rate || 5}
                />
              </div>
            ))
          )}
        </div>
      </div>
      {/* Modal */}
      {selectedOffer && (
        <div className="offer-modal-overlay">
          <div className="offer-modal">
            {/* Close Button */}
            <div className="head-model">
              <h2 className="offer-modal-title">{selectedOffer.name}</h2>
              <button className="offer-modal-close" onClick={() => setSelectedOffer(null)} aria-label="Close">
                <FaTimes />
              </button>
            </div>
            {/* Offer Image */}
            <div className="offer-modal-bg-overlay">
              <img src={selectedOffer.image_url} alt={selectedOffer.title} className="offer-modal-bg" />
              <img src={selectedOffer.image_url} alt={selectedOffer.title} className="offer-modal-img" />
              <FaApple className="offer-modal-appicon" />
            </div>
            {/* Price & Reward */}
            <div className="offer-modal-price">
              <h3>{selectedOffer.payout ? `$${(selectedOffer.payout / 100).toFixed(2)}` : ""}</h3>
              <div className="offer-modal-rating">
                {renderStars(selectedOffer.rate || 5)}
                <span className="offer-modal-rating-num">{selectedOffer.rate || 5}</span>
              </div>
            </div>
            {/* Play and Earn Button */}
            <a
              href={selectedOffer.click_url}
              target="_blank"
              rel="noopener noreferrer"
              className="offer-modal-play-btn"
            >
              <h3>Play and Earn</h3>
            </a>
            {/* Description */}
            <div className="offer-modal-text">
              <h4>Description:</h4>
              <p>{selectedOffer.description1}</p>
              <p>{selectedOffer.description2}</p>
              <p>{selectedOffer.description3}</p>
            </div>
            {/* Events (Rewards) */}
            {selectedOffer.events && selectedOffer.events.length > 0 && (
              <div className="offer-modal-events">
                {selectedOffer.events.map((event) => (
                  <div key={event.id} className="event-item">
                    <h4>${event.payout}</h4>
                    <p>{event.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <br />
      <br />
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
    </div>
  )
}
