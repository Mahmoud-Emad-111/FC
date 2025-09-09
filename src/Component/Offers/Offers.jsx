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
import { UAParser } from 'ua-parser-js';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';
import { Link } from 'react-router-dom';
import { DiAndroid as AndroidIcon } from 'react-icons/di';
import { FaApple as AppleIcon } from 'react-icons/fa';

export default function Offers() {
  const [sort, setSort] = useState('highest');
  const [offers, setOffers] = useState([]);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState('all'); // new: all | PC | Android | iOS

  // Modal state
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: '',
    title: '',
    message: '',
    onClose: null
  });
 // When user clicks Play, record the offer in My Offers immediately
    const handleStartOfferClick = async (e, offer) => {
        try {
            const externalOfferId =
              offer?.offer_id ??
              offer?.id ??
              offer?.offer?.offer_id ??
              offer?.offer?.id;

            if (!externalOfferId) {
              console.warn('Missing offer_id for start');
              return;
            }

            // Fire-and-forget; do not block opening the offer page (target="_blank")
            https.post('/Offers/start', { offer_id: String(externalOfferId) })
              .catch(err => console.error('start offer error', err));
        } catch (err) {
            console.error('Failed to start offer', err);
        }
    };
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

  // Helper: normalize payout (support payout_cents, payout, payout.reward, etc.)
  const getPayoutDisplay = (item) => {
    // try common fields
    const payoutCents = item?.payout_cents ?? item?.payout?.cents ?? item?.payout?.reward_cents;
    const payoutNumber = item?.payout ?? item?.payout?.reward ?? item?.payout_amount;
    // determine amount in base currency units
    let amount = null;
    if (typeof payoutCents === 'number') amount = payoutCents / 100;
    else if (typeof payoutNumber === 'number') {
      // sometimes payout already in cents or in units; try to infer:
      // if large number (>1000) assume cents
      amount = payoutNumber > 1000 ? payoutNumber / 100 : payoutNumber;
    }
    if (amount === null) return '';
    // keep same formatting used in Earn (without extra symbol you can adjust)
    return `$${amount.toFixed(2)}`;
  };

  const getPlatformLabel = (item) => {
    return item.platform || item.device || (Array.isArray(item.devices) ? item.devices[0] : undefined) || '';
  };

  const platformIcon = (platform) => {
    const p = (platform || '').toLowerCase();
    if (p.includes('android')) return <AndroidIcon />;
    if (p.includes('ios') || p.includes('iphone') || p.includes('ipad') || p.includes('apple')) return <AppleIcon />;
    return <IoIosDesktop />;
  };

  // Helper to render rating stars (keeps simple fallback)
  const renderStars = (rate = 0) => {
    const fullStars = Math.floor(rate);
    const halfStar = rate % 1 >= 0.5;
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star">&#9733;</span>);
    }
    if (halfStar) {
      stars.push(<span key="half" className="star half">&#9733;</span>);
    }
    return stars;
  };

  // Device + location detection and fetch
  useEffect(() => {
    const getDeviceInfo = async () => {
      const ua = navigator.userAgent || '';
      const uaLower = ua.toLowerCase();
      const uaData = navigator.userAgentData || null;

      // High-entropy UA-CH hints (Chromium)
      let hints = {};
      try {
        if (uaData && typeof uaData.getHighEntropyValues === 'function') {
          hints = await uaData.getHighEntropyValues([
            'platform',
            'mobile',
            'model'
          ]);
        }
      } catch {
        // ignore
      }

      // Parse using UAParser for robust baseline
      const parser = new UAParser(ua);
      const parsed = parser.getResult();

      const platformRaw = hints.platform || uaData?.platform || navigator.platform || '';
      const platformLow = platformRaw.toLowerCase();

      const osNameRaw = (parsed.os.name || '').toLowerCase();
      const deviceTypeRaw = (parsed.device.type || '').toLowerCase();
      const deviceModelRaw = (parsed.device.model || '').toLowerCase();

      // iOS family detection (iPadOS 13+ can look like Mac)
      const isIPhone = /iphone/.test(deviceModelRaw) || /\biphone\b/.test(uaLower);
      const isIPod = /ipod/.test(deviceModelRaw) || /\bipod\b/.test(uaLower);
      const isIPadUA = /ipad/.test(deviceModelRaw) || /\bipad\b/.test(uaLower);
      const isMacLikeUA = /macintosh|mac os x/.test(uaLower) || /mac/.test(platformLow);
      const hasTouch = Number(navigator.maxTouchPoints || 0) > 1;
      const isIPadModern = !isIPadUA && isMacLikeUA && hasTouch;
      const isIPad = isIPadUA || isIPadModern;
      const isIOS = isIPhone || isIPad || isIPod || osNameRaw.includes('ios');

      // OS flags fallback
      const isAndroid = osNameRaw.includes('android') || /android/.test(uaLower) || platformLow.includes('android');
      const isWindows = osNameRaw.includes('windows') || /windows/.test(uaLower) || platformLow.includes('win');
      const isChromeOS = platformLow.includes('cros') || platformLow.includes('chrome os') || /cros|chrome os/.test(uaLower);
      const isLinux = osNameRaw.includes('linux') || /linux/.test(uaLower) || platformLow.includes('linux') || isChromeOS;
      const isMacDesktop = (osNameRaw.includes('mac') || platformLow.includes('mac') || /macintosh|mac os x/.test(uaLower)) && !isIOS;

      // Phone vs Tablet heuristics
      const isTabletUA = /tablet|ipad/i.test(ua);
      const isMobileUA = /mobi|mobile/i.test(ua);
      const dpWidth = (Math.min(window.screen.width || 0, window.screen.height || 0) / (window.devicePixelRatio || 1)) || 0;
      const looksTablet = dpWidth >= 600; // common tablet threshold
      const modelLow = (hints.model || deviceModelRaw || '').toLowerCase();
      const isAndroidTabletByModel = /(\bsm\-t\b|tab|nexus 7|nexus 9|xoom|shield|kffowi|kfsowi|kfapwi|lenovo|mediapad)/i.test(modelLow);

      // device_type mapping (tablet | mobile | desktop)
      let device_type = 'desktop';
      if (deviceTypeRaw === 'tablet') {
        device_type = 'tablet';
      } else if (deviceTypeRaw === 'mobile') {
        device_type = 'mobile';
      } else if (isIPad) {
        device_type = 'tablet';
      } else if (isIPhone) {
        device_type = 'mobile';
      } else if (isAndroid) {
        if (typeof hints.mobile === 'boolean') {
          device_type = hints.mobile ? 'mobile' : 'tablet';
        } else if (isTabletUA || isAndroidTabletByModel || (!isMobileUA && looksTablet)) {
          device_type = 'tablet';
        } else {
          device_type = isMobileUA ? 'mobile' : 'desktop';
        }
      } else if (typeof hints.mobile === 'boolean') {
        device_type = hints.mobile ? 'mobile' : 'desktop';
      } else {
        // Non-Android/iOS touch-capable devices (e.g., Windows tablets/convertibles)
        const touchPoints = Number(navigator.maxTouchPoints || 0);
        if (touchPoints > 1 && looksTablet) {
          device_type = 'tablet';
        } else if (touchPoints > 1 && !looksTablet) {
          device_type = 'mobile';
        } else {
          device_type = /mobi|mobile/.test(uaLower) ? 'mobile' : 'desktop';
        }
      }

      // device_name mapping
      let device_name = 'other';
      if (isIPhone) device_name = 'iphone';
      else if (isIPad) device_name = 'ipad';

      // device_os mapping to required list
      const platformMap = (name) => {
        const p = (name || '').toLowerCase();
        if (p.includes('android')) return 'android';
        if (p.includes('ios')) return 'ios';
        if (p.includes('windows')) return 'windows';
        if (p.includes('mac')) return isIOS ? 'ios' : 'macosx';
        if (p.includes('linux') || p.includes('cros') || p.includes('chrome os')) return 'linux';
        return null;
      };

      let device_os =
        platformMap(platformRaw) ||
        (osNameRaw.includes('android') ? 'android' :
         osNameRaw.includes('ios') ? 'ios' :
         osNameRaw.includes('windows') ? 'windows' :
         osNameRaw.includes('mac') ? (isIOS ? 'ios' : 'macosx') :
         osNameRaw.includes('linux') ? 'linux' : null);

      if (!device_os) {
        if (isAndroid) device_os = 'android';
        else if (isIOS) device_os = 'ios';
        else if (isWindows) device_os = 'windows';
        else if (isMacDesktop) device_os = 'macosx';
        else if (isLinux) device_os = 'linux';
        else device_os = 'linux'; // safe default
      }

      // Final normalization to ensure exact values
      if (isIOS) device_os = 'ios';
      device_name = isIPhone ? 'iphone' : (isIPad ? 'ipad' : 'other');
      if (isIPhone) device_type = 'mobile';
      else if (isIPad) device_type = 'tablet';

      device_os = (device_os || '').toLowerCase();
      if (!['android', 'ios', 'windows', 'macosx', 'linux'].includes(device_os)) {
        device_os = isIOS ? 'ios'
          : isAndroid ? 'android'
          : isWindows ? 'windows'
          : isMacDesktop ? 'macosx'
          : 'linux';
      }

      return {
        user_agent: ua,
        device_name,
        device_type,
        device_os
      };
    };

    const getLocationInfo = async () => {
      try {
        const res = await fetch("https://ipwho.is/");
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
      const device = await getDeviceInfo();
      const location = await getLocationInfo();

      const payload = {
        country_code: location.country_code,
        ip: location.ip,
        ...(selectedDevice !== 'all' ? { device: selectedDevice } : {}),
        device_os: device.device_os,
        device_type: device.device_type,
        user_agent: device.user_agent,
        device_name: device.device_name,
      };

      try {
        const res = await https.post('/Offers/Get', payload);
        // API may return different shapes; prefer res.data.data else res.data
        const list = (res?.data?.data) ?? (res?.data) ?? [];
        setOffers(list);
      } catch (err) {
        setOffers([]);
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    sendDeviceData();
  }, [selectedDevice]);

  // Skeleton array for loading state
  const skeletonArray = Array(12).fill(0);

  // Device filter UI (copied from Earn)
  const DeviceFilter = () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '8px 0 12px 0' }}>
        <button
            onClick={() => setSelectedDevice('all')}
            style={{
                padding: '6px 10px',
                borderRadius: 16,
                border: '1px solid #444',
                background: selectedDevice === 'all' ? '#3b3b5b' : 'transparent',
                color: '#fff',
                cursor: 'pointer'
            }}
        >All</button>
        <button
            onClick={() => setSelectedDevice('PC')}
            style={{
                padding: '6px 10px',
                borderRadius: 16,
                border: '1px solid #444',
                background: selectedDevice === 'PC' ? '#3b3b5b' : 'transparent',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6
            }}
        ><IoIosDesktop /> PC</button>
        <button
            onClick={() => setSelectedDevice('Android')}
            style={{
                padding: '6px 10px',
                borderRadius: 16,
                border: '1px solid #444',
                background: selectedDevice === 'Android' ? '#3b3b5b' : 'transparent',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6
            }}
        ><DiAndroid /> Android</button>
        <button
            onClick={() => setSelectedDevice('iOS')}
            style={{
                padding: '6px 10px',
                borderRadius: 16,
                border: '1px solid #444',
                background: selectedDevice === 'iOS' ? '#3b3b5b' : 'transparent',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6
            }}
        ><FaApple /> iOS</button>
    </div>
  );

  return (
    <div className='Offers'>
      <NavBar />
      <div className="container">
        
        <div className="offers-content">
          {/* header + device filter */}
          <div className="LinkOffers" style={{ width: '100%', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between',flexWrap:' wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FaFire style={{ color: 'var(--btn-color)', fontSize: '1.2rem' }} />
              <h2 style={{ margin: 0 }}>offers</h2>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Link to="/earn" style={{ color: 'var(--btn-color)' }}>Back to Earn</Link>
            </div>
          {/* <DeviceFilter /> */}
          </div>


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
                  image={item.image_url || item.offer?.image || item.icon || item.icon_url}
                  name={item.name || item.offer?.name || item.title}
                                            price={item.payout.reward || item.payout }
                  task={item.categories || item.category}
                  rate={item.rate || 5}
                  platform={getPlatformLabel(item)}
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
              <h2 className="offer-modal-title">{selectedOffer.offer?.name || selectedOffer.name}</h2>
              <button className="offer-modal-close" onClick={() => setSelectedOffer(null)} aria-label="Close">
                <FaTimes />
              </button>
            </div>
            {/* Offer Image */}
            <div className="offer-modal-bg-overlay">
              <img src={selectedOffer.image_url || selectedOffer.offer?.image || selectedOffer.icon} alt={selectedOffer.title || selectedOffer.name} className="offer-modal-bg" />
              <img src={selectedOffer.image_url || selectedOffer.offer?.image || selectedOffer.icon} alt={selectedOffer.title || selectedOffer.name} className="offer-modal-img" />
              {/* <span className="offer-modal-appicon">{platformIcon(getPlatformLabel(selectedOffer))}</span> */}
            </div>
            {/* Price & Reward */}
            <div className="offer-modal-price">
                            <h3>${selectedOffer.payout.reward || selectedOffer.payout}</h3>
              <div className="offer-modal-rating">
                {renderStars(selectedOffer.rate || 5)}
                <span className="offer-modal-rating-num">{selectedOffer.rate || 5}</span>
              </div>
            </div>
            {/* Play and Earn Button */}
            <Link 
                            onClick={(e) => handleStartOfferClick(e, selectedOffer)}
            
            to={(selectedOffer.click_url || selectedOffer.url) || '#'} target="_blank" className="offer-modal-play-btn">
              <h3>Play and Earn</h3>
            </Link>
            {/* Description */}
            <div className="offer-modal-text">
              <h4>Description:</h4>
              <div dangerouslySetInnerHTML={{ __html: selectedOffer.description1 || selectedOffer.offer?.description || '' }} />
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
