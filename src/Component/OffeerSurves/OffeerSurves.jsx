import React, { useRef, useState, useEffect } from 'react';
import { MdGames } from 'react-icons/md';
import '../OfferPartners/OfferPartners.css';
import imageOffery from '../../Assets/partners/offery.png';
import imageGleam from '../../Assets/partners/Gleam.png';
import imageNotik from '../../Assets/partners/notik.png';
import imageExcentiv from '../../Assets/partners/excentiv.png';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import { FaTimes } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { RiStarSFill } from 'react-icons/ri';
import { useAuth } from '../../contexts/AuthContext';
import { FaLock } from 'react-icons/fa';

export default function OffeerSurves() {
  const userId = localStorage.getItem('ID') || '1';

  const partners = [
    {
      image: imageOffery,
      title: 'Offery',
      link: 'https://offery.io',
      bg: 'linear-gradient(160deg, #181818, #202020, rgba(0, 102, 204, 0.20))',
      glow: {
        background:
          'linear-gradient(90deg, rgba(0,102,204,0) 0%, rgba(0,102,204,1) 50%, rgba(0,102,204,0) 100%)',
        boxShadow: '0 0 12px rgba(0, 102, 204, 0.9), 0 0 24px rgba(0, 102, 204, 0.6)'
      },
      iframe: (
        <iframe
          style={{ width: '100%', height: '100%', border: 'none' }}
          scrolling="yes"
          frameBorder="0"
          src={`https://offery.io/offerwall/y2xbe5gxhb7lct7k7smfe2zhniw1bd/${userId}`}
        />
      )
    },
    {
      image: imageExcentiv,
      title: 'Excentiv',
      link: 'https://excentiv.com',
      bg: 'linear-gradient(160deg,#181818,#202020,rgba(0, 153, 255, 0.20))',
      glow: {
        background:
          'linear-gradient(90deg, rgba(0,153,255,0) 0%, rgba(0,153,255,1) 50%, rgba(0,153,255,0) 100%)',
        boxShadow:
          '0 0 12px rgba(0, 153, 255, 0.9), 0 0 24px rgba(0, 153, 255, 0.6)'
      },
      iframe: (
        <iframe
          style={{ width: '100%', height: '100%', border: 'none' }}
          frameBorder="0"
          src={`https://excentiv.com/offerwall/?userid=${userId}&key=4DsP7EIJZF36BhjWYx5O`}
        />
      )
    },
    {
      image: imageNotik,
      title: 'Notike',
      link: 'https://notik.me',
      bg: 'linear-gradient(160deg, #181818, #202020, rgba(0,162,255,0.2))',
      glow: {
        background:
          'linear-gradient(90deg, rgba(0,162,255,0) 0%, rgba(0,255,180,1) 50%, rgba(0,255,180,0) 100%)',
        boxShadow: '0 0 12px rgba(0,255,180,0.9), 0 0 24px rgba(0,162,255,0.5)'
      },
      iframe: (
        <iframe
          src={`https://notik.me/coins?api_key=UFkpUui1jDH7eNccoUP0ZxNaG12KYfTK&pub_id=iivJLe&app_id=22Zjg4GEN6&user_id=${userId}`}
          style={{ width: '100%', height: '100%', border: 'none' }}
        />
      )
    },
    {
      image: imageGleam,
      title: 'Gleamads',
      link: 'https://gleamads.com',
      bg: 'linear-gradient(160deg, #181818, #202020, rgba(0, 204, 204, 0.20))',
      glow: {
        background:
          'linear-gradient(90deg, rgba(0,204,204,0) 0%, rgba(0,204,204,1) 50%, rgba(0,204,204,0) 100%)',
        boxShadow: '0 0 12px rgba(0,204,204,0.9), 0 0 24px rgba(0,204,204,0.6)'
      },
      iframe: (
        <iframe
          style={{ width: '100%', height: '100%', border: 'none' }}
          src={`https://gleamads.com/offerwall/4sf3dj2wljvmapv2nat3bmgbl7wv04/${userId}`}
        />
      )
    }
  ];

  const scrollRef = useRef();
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const isDraggingRef = useRef(false);

  const [activePartner, setActivePartner] = useState(null);
  const [blockedModal, setBlockedModal] = useState({ open: false, message: '' });

  const resolveClientCountry = async () => {
    try {
      const res = await fetch('https://ipwho.is/');
      if (!res.ok) return null;
      const json = await res.json();
      return (json?.country_code || json?.country || '')?.toString()?.toUpperCase() || null;
    } catch (err) {
      return null;
    }
  };

  // Level system
  const { user } = useAuth();
  const userBalance = Number((user?.wallet ?? user?.total_earnings ?? 0)) || 0;
  const userLevel = Math.max(0, Math.floor(userBalance / 10));
  const levels = {
    'Offery': 1,
    'Excentiv': 1,
    'Gleamads': 2,
    'Notik': 3,
  };
  const items = partners.map(p => ({ ...p, level: (typeof p.level === 'number' ? p.level : (levels[p.title] ?? 0)) }));

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActivePartner(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className='OfferPartners container'>
      <div className="headIcon">
        <div className="text">
          <MdGames />
          <h2>Survey partners</h2>
        </div>
        <div className="arrows">
          <button
            className="arrow arrow-left"
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const amount = el.clientWidth * 0.6;
              el.scrollBy({ left: -amount, behavior: 'smooth' });
            }}
            aria-label="Previous"
          >
            <FaChevronLeft />
          </button>
          <button
            className="arrow arrow-right"
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const amount = el.clientWidth * 0.6;
              el.scrollBy({ left: amount, behavior: 'smooth' });
            }}
            aria-label="Next"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className="PartnersContent">
        <div
          className="partners-scroll"
          ref={scrollRef}
          onPointerDown={(e) => {
            if (e.pointerType && e.pointerType !== 'mouse') return;
            isDownRef.current = true;
            startXRef.current = e.clientX || 0;
            scrollLeftRef.current = scrollRef.current ? scrollRef.current.scrollLeft : 0;
            isDraggingRef.current = false;
            scrollRef.current && scrollRef.current.classList.add('dragging');
            try { e.target.setPointerCapture && e.target.setPointerCapture(e.pointerId); } catch (err) {}
          }}
          onPointerMove={(e) => {
            if (e.pointerType && e.pointerType !== 'mouse') return;
            if (!isDownRef.current || !scrollRef.current) return;
            const x = e.clientX || 0;
            const walk = (startXRef.current - x);
            if (Math.abs(walk) > 5) isDraggingRef.current = true;
            scrollRef.current.scrollLeft = scrollLeftRef.current + walk;
          }}
          onPointerUp={(e) => {
            if (e.pointerType && e.pointerType !== 'mouse') return;
            isDownRef.current = false;
            scrollRef.current && scrollRef.current.classList.remove('dragging');
            try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (err) {}
            setTimeout(() => { isDraggingRef.current = false; }, 50);
          }}
          onPointerCancel={(e) => {
            if (e.pointerType && e.pointerType !== 'mouse') return;
            isDownRef.current = false;
            scrollRef.current && scrollRef.current.classList.remove('dragging');
            try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (err) {}
            isDraggingRef.current = false;
          }}
        >
          {items.map((item, index) => (
            <div key={index} className="partner-item">
              <a
                href={item.link}
                onClick={async (e) => {
                  if (isDraggingRef.current) {
                    e.preventDefault();
                    return;
                  }
                  const isLocked = userLevel < (item.level || 0);
                  if (isLocked) {
                    e.preventDefault();
                    return;
                  }
                  e.preventDefault();
                  const clientCountry = await resolveClientCountry();
                  const userCountry = (user?.country_code || '')?.toString()?.toUpperCase() || null;
                  if (userCountry && clientCountry && userCountry !== clientCountry) {
                    setBlockedModal({ open: true, message: `Your account country is ${userCountry} but your current location appears to be ${clientCountry}. Disable VPN or connect from your country to open this partner.` });
                    return;
                  }
                  setActivePartner(item);
                }}
                className={`partner-link ${userLevel < (item.level || 0) ? 'locked' : ''}`}
                style={{ background: item.bg || 'transparent' }}
              >
                <img src={item.image} alt={item.title} style={userLevel < (item.level || 0) ? { filter: 'blur(2px) grayscale(0.5)' } : undefined} />
                <div className="play-icon"></div>
                <div className="partner_title">
                  <p>{item.title}</p>
                  <div className="rate">
                    <RiStarSFill /><RiStarSFill /><RiStarSFill /><RiStarSFill /><RiStarSFill />
                  </div>
                </div>
                <div
                  className="glow-line"
                  style={{
                    background: item.glow?.background || undefined,
                    boxShadow: item.glow?.boxShadow || undefined,
                  }}
                ></div>
                <div style={{ position: 'absolute', inset: 0, display: (userLevel < (item.level || 0)) ? 'flex' : 'none', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.35)', zIndex: 4, backdropFilter: 'blur(1px)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#fff', fontSize: 14 }}>
                    <FaLock /> <span>Level {item.level} required</span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      {activePartner && (
        <div className="partner-modal-overlay" onClick={() => setActivePartner(null)}>
          <div className="partner-modal-container" onClick={(e) => e.stopPropagation()}>
            <header className="partner-modal-header">
              <div className="partner-left">
                <img src={activePartner.image} alt={activePartner.title} className="partner-thumb" />
                <div className="partner-meta">
                  <div
                    className="glow-line"
                    style={{
                      background: activePartner.glow?.background || undefined,
                      boxShadow: activePartner.glow?.boxShadow || undefined,
                    }}
                  ></div>
                  <a
                    className="partner-external"
                    href="#"
                    onClick={async (e) => {
                      e.preventDefault();
                      const clientCountry = await resolveClientCountry();
                      const userCountry = (user?.country_code || '')?.toString()?.toUpperCase() || null;
                      if (userCountry && clientCountry && userCountry !== clientCountry) {
                        setBlockedModal({ open: true, message: `Your account country is ${userCountry} but your current location appears to be ${clientCountry}. Disable VPN or connect from your country to open this partner.` });
                        return;
                      }
                      const iframeSrc = activePartner.iframe ? activePartner.iframe.props.src : activePartner.link;
                      window.open(iframeSrc, '_blank', 'noopener,noreferrer');
                    }}
                    rel="noopener noreferrer"
                    aria-label="Open iframe in new page"
                  >
                    <FiExternalLink />
                  </a>
                </div>
              </div>
              <button className="partner-modal-close" onClick={() => setActivePartner(null)} aria-label="Close">
                <FaTimes />
              </button>
            </header>

            <div className="partner-modal-body">
              <div className="iframe-card">
                {activePartner.iframe ? (
                  React.cloneElement(activePartner.iframe, {
                    style: { width: '100%', height: '100%', border: 'none' },
                  })
                ) : (
                  <iframe
                    src={activePartner.link}
                    title={activePartner.title}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                )}
              </div>
            </div>

          </div>
        </div>
      )}
      {blockedModal.open && (
        <div className="partner-modal-overlay" onClick={() => setBlockedModal({ open: false, message: '' })}>
          <div className="partner-modal-container" onClick={(e) => e.stopPropagation()}>
            <header className="partner-modal-header">
              <div className="partner-left">
                <div className="partner-meta">
                  <h3 style={{ margin: 0 }}>Location mismatch</h3>
                </div>
              </div>
              <button className="partner-modal-close" onClick={() => setBlockedModal({ open: false, message: '' })} aria-label="Close">
                <FaTimes />
              </button>
            </header>
            <div className="partner-modal-body" style={{ padding: 20 }}>
              <p style={{ color: '#ddd' }}>{blockedModal.message}</p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
                <button onClick={() => setBlockedModal({ open: false, message: '' })} style={{ padding: '8px 12px', borderRadius: 6 }}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
