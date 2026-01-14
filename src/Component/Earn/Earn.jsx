import React, { useEffect, useRef, useState } from 'react'
import NavBar from '../NavBar/NavBar'
import { DiAndroid } from 'react-icons/di'
import { IoIosDesktop } from 'react-icons/io'
import OfferCart from '../OfferCart/OfferCart'
import './Earn.css';
import { Link } from "react-router-dom";
import Surveys from "../Surveys/Surveys";
import OfferPartners from "../OfferPartners/OfferPartners";
import OffeerSurves from "../OffeerSurves/OffeerSurves";
import Footer from '../Footer/Footer';
import SEOHead from '../../components/SEO/SEOHead';
import { seoConfig, structuredDataTemplates } from '../../components/SEO/seoConfig';
import AlertModal from '../Modal/AlertModal';

import https from "../https";
import { FaApple, FaChevronLeft, FaChevronRight, FaFire, FaStar } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { UAParser } from 'ua-parser-js';
import { TbBoxMultiple } from 'react-icons/tb'

export default function Earn() {
  const featuredScrollRef = useRef(null);
  const otherScrollRef = useRef(null);
  
  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const [Offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [selectedDevice, setSelectedDevice] = useState('all'); // all | PC | Android | iOS
  const [alertModalCtx, setAlertModalCtx] = useState({
    isOpen: false,
    type: 'warning',
    title: '',
    message: ''
  });

  const SCROLL_AMOUNT = 460; // مقدار التمرير لكل ضغطة (عدل إذا احتجت)

  // Detect default device once
  const detectDefaultDevice = () => {
      const ua = navigator.userAgent || '';
      const platform = navigator.platform || '';
      if (/Android/i.test(ua)) return 'Android';
      if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
      if (platform.includes('Mac') || platform.includes('Win') || platform.includes('Linux')) return 'PC';
      return 'all';
  };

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

      const fetchOffers = async () => {
          setLoading(true);
          const deviceInfo = await getDeviceInfo();
          const location = await getLocationInfo();

          const payload = {
              country_code: location.country_code,
              ip: location.ip,
              ...(selectedDevice !== 'all' ? { device: selectedDevice } : {}),
              device_os: deviceInfo.device_os,
              device_type: deviceInfo.device_type,
              user_agent: deviceInfo.user_agent,
              device_name: deviceInfo.device_name,
          };

          try {
              const res = await https.post('/Offers/Get', payload);
              setOffers(res.data?.data || []);
          } catch (err) {
              console.error('Error fetching offers (Offery):', err);
              if (err.response && err.response.status === 403) {
                // Show warning modal for location mismatch / blocked / pending
                setAlertModalCtx({
                  isOpen: true,
                  type: 'warning',
                  title: 'Access Restricted',
                  message: err.response.data?.message || 'Please disable VPN to access offers.'
                });
              }
              setOffers([]);
          } finally {
              setLoading(false);
          }
      };

      // Initialize default device once
      // if (selectedDevice === 'all') {
      //     const d = detectDefaultDevice();
      //     // don't trigger extra render if already all
      //     if (d !== 'all') setSelectedDevice(d);
      // }

      fetchOffers();
  }, [selectedDevice]);

  // Mouse drag functionality (attach to featured scroll container)
  useEffect(() => {
    const container = featuredScrollRef.current;
    if (!container) return;

    const handleMouseDown = (e) => {
      setIsDragging(true);
      setStartX(e.clientX - container.offsetLeft);
      setScrollLeft(container.scrollLeft);
      container.style.cursor = 'grabbing';
      container.style.userSelect = 'none';
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.clientX - container.offsetLeft;
      const walk = x - startX; // Natural mouse movement without speed multiplier
      container.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      container.style.cursor = 'grab';
      container.style.userSelect = 'auto';
    };

    const handleMouseLeave = () => {
      setIsDragging(false);
      container.style.cursor = 'grab';
      container.style.userSelect = 'auto';
    };

    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mousemove', handleMouseMove, { passive: false });
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mouseleave', handleMouseLeave);

    // Set initial cursor style
    container.style.cursor = 'grab';

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDragging, startX, scrollLeft]);

  // Helper to render rating stars
  const renderStars = (rate = 0) => {
      const fullStars = Math.floor(rate);
      const halfStar = rate % 1 >= 0.5;
      const stars = [];
      for (let i = 0; i < fullStars; i++) {
          stars.push(<FaStar key={i} className="star" />);
      }
      if (halfStar) {
          stars.push(<FaStar key="half" className="star half" />);
      }
      return stars;
  };
  console.log('Selected Device:', selectedDevice);
  const getPayoutDisplay = (item) => {
      const payoutCents = item.payout_cents;
      const payout = item.payout;
      const amount = typeof payoutCents === 'number' ? payoutCents / 100 : (typeof payout === 'number' ? payout : null);
      return amount !== null ? `${amount.toFixed(2)}` : '';
  };

  const getPlatformLabel = (item) => {
      return item.platform || item.device || (Array.isArray(item.devices) ? item.devices[0] : undefined) || '';
  };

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

  const breadcrumbs = [
      { name: "Home", url: "/" },
      { name: "Earn", url: "/earn" }
  ];

  const structuredData = [
      structuredDataTemplates.website,
      structuredDataTemplates.breadcrumbList(breadcrumbs)
  ];

  const DeviceFilter = () => (
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '8px 0 12px 0' }}>
          <button
              onClick={() => setSelectedDevice('all')}
              style={{
                  padding: '6px 10px',
                  borderRadius: 16,
                  border: '1px solid #444',
                  background: selectedDevice === 'all' ? '#151515' : 'transparent',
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
                  background: selectedDevice === 'PC' ? '#151515' : 'transparent',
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
                  background: selectedDevice === 'Android' ? '#151515' : 'transparent',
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
                  background: selectedDevice === 'iOS' ? '#151515' : 'transparent',
                  color: '#fff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
              }}
          ><FaApple /> iOS</button>
      </div>
  );

  const platformIcon = (platform) => {
      const p = (platform || '').toLowerCase();
      if (p.includes('android')) return <DiAndroid />;
      if (p.includes('ios') || p.includes('iphone') || p.includes('ipad')) return <FaApple />;
      return <IoIosDesktop />;
  };

  // دوال التمرير للقسم Featured
  const scrollLeftFeatured = () => {
    const container = featuredScrollRef.current; // now the wrapper with overflow
    if (!container) return;

    const content = container.querySelector('.offers-scroll-content');
    if (!content) return;

    const children = Array.from(content.children).filter(c => c.classList && c.classList.contains('cursor-pointer'));
    const gap = 12;
    const cardWidth = children.length ? (children[0].offsetWidth || 145) : 145;
    const step = 2;
    const amount = step * (cardWidth + gap);

    // use scrollBy on the container viewport so browser handles bounds and smooth behavior
    console.log('scrollLeftFeatured click', { amount, cardWidth, childrenCount: children.length, containerClient: container.clientWidth, containerScrollWidth: container.scrollWidth });
    container.scrollBy({ left: -amount, behavior: 'smooth' });
  };

  const scrollRightFeatured = () => {
    const container = featuredScrollRef.current;
    if (!container) return;

    const content = container.querySelector('.offers-scroll-content');
    if (!content) return;

    const children = Array.from(content.children).filter(c => c.classList && c.classList.contains('cursor-pointer'));
    const gap = 12;
    const cardWidth = children.length ? (children[0].offsetWidth || 145) : 145;
    const step = 2;
    const amount = step * (cardWidth + gap);

    console.log('scrollRightFeatured click', { amount, cardWidth, childrenCount: children.length, containerClient: container.clientWidth, containerScrollWidth: container.scrollWidth });
    container.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const scrollLeftOther = () => {
    const container = otherScrollRef.current;
    if (!container) return;
    // حاول الحصول على عرض البطاقة الفعلية داخل الحاوية
    const card = container.querySelector('.offerItem');
    const gap = 12; // إذا في gap مختلف عدّله ليتوافق مع CSS
    const cardWidth = card && card.offsetWidth ? card.offsetWidth : 145;
    const visible = Math.max(1, Math.floor(container.clientWidth / (cardWidth + gap)));
    const amount = visible * (cardWidth + gap);
    container.scrollBy({ left: -amount, behavior: 'smooth' });
  };

  const scrollRightOther = () => {
    const container = otherScrollRef.current;
    if (!container) return;
    const card = container.querySelector('.offerItem');
    const gap = 12;
    const cardWidth = card && card.offsetWidth ? card.offsetWidth : 145;
    const visible = Math.max(1, Math.floor(container.clientWidth / (cardWidth + gap)));
    const amount = visible * (cardWidth + gap);
    container.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="Earn">
      <SEOHead
        {...seoConfig.earn}
        structuredData={structuredData}
      />
      <NavBar />
      <div className="larage-container">
        <div className="deviceFilte">
          <DeviceFilter />
        </div>
        <div className="offers-container">
          {/* Featured Offers */}
          <div className="offers ">
            <div className="LinkOffers">
              <div className="head_offer">
                <FaFire />
                <h2>Featured Offers</h2>
              </div>

              <div className="arrows">
                <Link to='/offers'>View All</Link>

                {/* Nav arrows (desktop only) */}
                <div className="nav-arrows">
                  <button type="button" className="arrow arrow-left" aria-label="Previous" onClick={(e) => { e.preventDefault(); console.log('click left'); scrollLeftFeatured(); try{ e.currentTarget && e.currentTarget.blur(); }catch{} }}>
                    <FaChevronLeft />
                  </button>
                  <button type="button" className="arrow arrow-right" aria-label="Next" onClick={(e) => { e.preventDefault(); console.log('click right'); scrollRightFeatured(); try{ e.currentTarget && e.currentTarget.blur(); }catch{} }}>
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            </div>

            <div className="offers-scroll-container" ref={featuredScrollRef} style={{ cursor: isDragging ? 'grabbing' : 'grab' }}>
              <div 
                className="offers-scroll-content"
              >
                {loading ? (
                  Array(8).fill(0).map((_, idx) => (
                    <div key={idx} style={{ padding: "0 8px", flexShrink: 0 }}>
                      <Skeleton height={220} width={145} borderRadius={16} highlightColor='#101010'  baseColor="#151515" />
                    </div>
                  ))
                ) : (
                  (Offers || []).map((item, index) => (
                    <div key={index} onClick={() => setSelectedOffer(item)} className="cursor-pointer" style={{ flexShrink: 0 }}>
                      <OfferCart
                        className="offerItem"
                        image={item.image_url || item.offer.image || item.icon || item.icon_url}
                        name={item.name || item.offer.name }
                        price={item.payout.reward || item.payout }
                        // price={getPayoutDisplay(item)}
                        task={item.categories || item.category}
                        rate={item.rate}
                        platform={getPlatformLabel(item)}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Other Offers */}
          <div className="other-offers ">
            <div className="LinkOffers">
              <div className="head_offer">
                <TbBoxMultiple />
                <h2>Other Offers</h2>
              </div>
              <div className="arrows">
                <Link to='/offers'>View All</Link>

                {/* locked arrows - فقط للشكل (غير نشطة) */}
                <div className="nav-arrows locked">
                  <button className="arrow arrow-left" aria-label="Previous" disabled>
                    <FaChevronLeft />
                  </button>
                  <button className="arrow arrow-right" aria-label="Next" disabled>
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            </div>
            <div className="offers-scroll-container" ref={otherScrollRef}>
              <div className="offers-scroll-content">
                {loading ? (
                  Array(2).fill(0).map((_, idx) => (
                    <div key={idx} style={{ padding: "0 8px", flexShrink: 0 }}>
                      <Skeleton height={220} width={145} borderRadius={16} highlightColor='#101010' baseColor="#151515" />
                    </div>
                  ))
                ) : (
                  Offers.slice(-2).map((item, index) => (
                    <div key={index} onClick={() => setSelectedOffer(item)} className="cursor-pointer">
                      <OfferCart
                        className="offerItem"
                        image={item.image_url || item.offer?.image || item.icon || item.icon_url}
                        name={item.name || item.offer?.name}
                        price={item.payout?.reward || item.payout}
                        task={item.categories || item.category}
                        rate={item.rate}
                        platform={getPlatformLabel(item)}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal */}
      {selectedOffer && (
        <div className="offer-modal-overlay">
          <div className="offer-modal cart_dark">
            <div className="head-model">
              <h2 className="offer-modal-title">{selectedOffer.name || selectedOffer.name}</h2>
              <button className="offer-modal-close" onClick={() => setSelectedOffer(null)} aria-label="Close">
                <FaTimes />
              </button>
            </div>
            <div className="offer-modal-bg-overlay">
              <img src={selectedOffer.image_url || selectedOffer.offer.image || selectedOffer.icon} alt={selectedOffer.title} className="offer-modal-bg" />
              <img src={selectedOffer.image_url || selectedOffer.offer.image || selectedOffer.icon} alt={selectedOffer.title} className="offer-modal-img" />
              {/* <span className="offer-modal-appicon">{platformIcon(getPlatformLabel(selectedOffer))}</span> */}
            </div>
            <div className="offer-modal-price">
              <h3>${selectedOffer.payout.reward || selectedOffer.payout}</h3>
              <div className="offer-modal-rating">
                {renderStars(selectedOffer.rate)}
                <span className="offer-modal-rating-num">{selectedOffer.rate}</span>
              </div>
            </div>
            <Link
              to={(selectedOffer.click_url || selectedOffer.url) || '#'}
              target="_blank"
              className="offer-modal-play-btn"
              onClick={(e) => handleStartOfferClick(e, selectedOffer)}
            >
              <h3>
                Play and Earn
              </h3>
            </Link>
            <div className="offer-modal-text ">
              <h4>description:</h4>
              <div
                dangerouslySetInnerHTML={{
                __html: selectedOffer.description1 || selectedOffer.offer.description,
                }}
              />
              <p>{selectedOffer.description2}</p>
              <p>{selectedOffer.description3}</p>
            </div>
            {selectedOffer.events && selectedOffer.events.length > 0 && (
              <div className="offer-modal-events">
                {selectedOffer.events.map((event) => (
                  <div key={event.id} className="event-item cart_dark_model">
                    <h4>${event.payout}</h4>
                    <p>{event.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <Surveys />
      <OfferPartners />
      <br />
      <br />

      <OffeerSurves />
      <br />
      <br />
      <br />
      <br />
      {/* <br />
      <br />
      <br />
      <Footer /> */}
      <div className="EarnFooter">
        <Footer />
      </div>
      <AlertModal
        isOpen={alertModalCtx.isOpen}
        type={alertModalCtx.type}
        title={alertModalCtx.title}
        message={alertModalCtx.message}
        onClose={() => setAlertModalCtx({ ...alertModalCtx, isOpen: false })}
      />
    </div>
  )
}


