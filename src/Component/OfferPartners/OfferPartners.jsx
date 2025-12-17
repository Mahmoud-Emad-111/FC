import React, { useRef, useState, useEffect, useMemo } from 'react'
import { MdGames } from 'react-icons/md'
import './OfferPartners.css';
import image1 from '../../Assets/partners/mobivortex.png';
import image2 from '../../Assets/partners/Pubscale.png';
import image4 from '../../Assets/partners/Gleam.png';
import image5 from '../../Assets/partners/offery.png';
import image6 from '../../Assets/partners/adm.png';
import image7 from '../../Assets/partners/admantium.png';
import image8 from '../../Assets/partners/clickwall.png';
import image9 from '../../Assets/partners/adspiritmedia.png';
import image10 from '../../Assets/partners/notik.png';
import image11 from '../../Assets/partners/excentiv.png';
import image12 from '../../Assets/partners/as.png';
import { Link } from 'react-router-dom';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import { FaTimes } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { RiStarSFill } from "react-icons/ri";
import { useAuth } from '../../contexts/AuthContext';
import { FaLock } from 'react-icons/fa';


export default function OfferPartners() {
    const userId = localStorage.getItem('ID') || '1'; // use 1 as default if not found
    const partners=[
        {
          image:'https://torox.io/images/logo_torox_hd.png',
          title:"Torox",
          link:'https://torox.io',
          bg: 'linear-gradient(160deg, #181818, #202020, rgba(169,77,255,0.12))',
          glow: { background: 'linear-gradient( 90deg, rgba(0,109,152,0) 0%, rgba(0,109,152,1) 50%, rgba(0,109,152,0) 100% )', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
          iframe: <iframe src={`https://torox.io/ifr/show/30622/${userId}/16113`} allow="camera https://asmwall.com;" frameborder="0" allowfullscreen></iframe>


        },
    {
      image:'https://asmwall.com/framework/public/packages/adscend/images/logo.svg',
      title:"Adscendmedia",
      link:'https://asmwall.com',
      bg: 'linear-gradient( 160deg, #181818,   #202020, rgba(0,109,152, 0.20)  )',
      glow: { background: 'linear-gradient( 90deg, rgba(0,109,152,0) 0%, rgba(0,109,152,1) 50%, rgba(0,109,152,0) 100% )', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
      iframe: <iframe src={`https://asmwall.com/adwall/publisher/116600/profile/20056?subid1=${userId}`} allow="camera https://asmwall.com;" frameborder="0" allowfullscreen></iframe>


    },
    {
      image:'https://files.readme.io/c24493b-small-logo-white.png',
      title:"Revlum",
      link:'https://revlum.com',
      bg: 'linear-gradient(to top, rgb(249 172 22 / 8%), rgba(17, 153, 142, 0.067))',
      glow: { background: 'linear-gradient(90deg, rgba(249,172,22,0.0), rgba(249,172,22,0.95), rgba(249,172,22,0.0))', boxShadow: '0 0 18px rgba(249,172,22,0.9), 0 0 36px rgba(249,172,22,0.3)' },
      iframe:<iframe
      style={{width: '100%', height: '100%', border: 'none'}} 
      frameborder="0" src={`https://revlum.com/offerwall/q274i7rfzendbuzbfd6m6x8a2a7egl/${userId}`}></iframe>

    },
    {
      image:'https://publisher.monlix.com/assets/logo-lsO4ljrR.svg',
      title:"monlix",
      link:'https://monlix.com',
      bg: 'linear-gradient( 160deg, #181818,   #202020, rgba(0,109,152, 0.20)  )',
      glow: { background: 'linear-gradient( 90deg, rgba(0,109,152,0) 0%, rgba(0,109,152,1) 50%, rgba(0,109,152,0) 100% )', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
      iframe: <iframe src={`https://offers.monlix.com/?appid=5119&userid=${userId}`} allow="camera https://asmwall.com;" frameborder="0" allowfullscreen></iframe>


    },
        {
            image:image1,
            title:"Mobivortex",
            link:'https://vortexwall.com',
            bg: 'linear-gradient(160deg, #181818, #202020, rgba(169,77,255,0.12))',
            glow: { background: 'linear-gradient(90deg,rgba(169,77,255,0) 0%,rgba(169,77,255,1) 50%,rgba(169,77,255,0) 100%)', boxShadow: '0 0 12px rgba(169,77,255,0.9), 0 0 24px rgba(169,77,255,0.6)' },
            iframe: <iframe 
                      src={`https://vortexwall.com/ow/68a611a69a4744d0753be454/${userId}`} 
                      style={{width: '100%', height: '100%', border: 'none'}} 
                      title="Offer Wall"
                    />
        },
        {
            image:image8,
            title:"Clickwall",
            link:'https://clickwall.net',
            bg: 'linear-gradient(160deg,#181818,#202020,rgba(255, 255, 255, 0.3))',
            glow: { background: 'linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,5) 50%,rgba(255,255,255,0) 100%)', boxShadow: '0 0 12px rgba(255, 255, 255, 0.9), 0 0 24px rgba(255, 255, 255, 0.6)' },
            iframe:<iframe 
                    style={{width: '100%', height: '100%', border: 'none'}} 
                    src={`https://clickwall.net/app/iframe/10442/${userId}`}>
                  </iframe>,
        },

        // {
        //   image:image11,
        //   title:"Excentiv",
        //   link:'https://excentiv.com',
        //   bg: 'linear-gradient(160deg,#181818,#202020,rgba(0, 153, 255, 0.20) )',
        //   glow: { background: 'linear-gradient( 90deg, rgba(0,153,255,0) 0%, rgba(0,153,255,1) 50%, rgba(0,153,255,0) 100% )', boxShadow: '0 0 12px rgba(0, 153, 255, 0.9), 0 0 24px rgba(0, 153, 255, 0.6)' },
        //   iframe:<iframe 
        //             style={{width: '100%', height: '100%', border: 'none'}} 
        //             frameBorder="0" 
        //             src={`https://excentiv.com/offerwall/?userid=${userId}&key=4DsP7EIJZF36BhjWYx5O`}>
        //          </iframe>,  
        // },
        {
            image:'https://bitcotasks.com/assets2/img/logo-nobg1.png',
            title:"Bitcotasks",
            link:'https://bitcotasks.com',
            bg: 'linear-gradient(to top, rgb(249 172 22 / 8%), rgba(17, 153, 142, 0.067))',
            glow: { background: 'linear-gradient(90deg, rgba(249,172,22,0.0), rgba(249,172,22,0.95), rgba(249,172,22,0.0))', boxShadow: '0 0 18px rgba(249,172,22,0.9), 0 0 36px rgba(249,172,22,0.3)' },
            iframe:<iframe
            style={{width: '100%', height: '100%', border: 'none'}} 
            frameborder="0" src={`https://bitcotasks.com//offerwall/yh2m1wwk4989u58jehawb8nh3geacz/${userId}`}></iframe>

        },
        // {
        //     image:image5,
        //     title:"Torox",
        //     link:'https://timewall.io/',
        //     bg: 'linear-gradient(to top, rgb(15 195 87), rgba(17, 153, 142, 0.0666666667))',
        //     iframe:<iframe
        //     style={{width: '100%', height: '100%', border: 'none'}} 
        //     src="https://wall.admantium.net/wall?apiKey=[API_KEY]&userId=1"></iframe>
        // },
        {
            image:image2,
            title:"Pubscale",
            link:'https://wow.pubscale.com',
            bg: 'linear-gradient( 160deg, #181818,    #202020,   rgba(51, 204, 255, 0.20)  )',
            glow: { background: 'linear-gradient( 90deg, rgba(51,204,255,0) 0%, rgba(51,204,255,1) 50%, rgba(51,204,255,0) 100% )', boxShadow: '0 0 12px rgba(51, 204, 255, 0.9), 0 0 24px rgba(51, 204, 255, 0.6)' },
            iframe:<iframe id="pubscale-wow-iframe" src={`https://wow.pubscale.com?app_id=62937926&user_id=${userId}`}></iframe>
        },
        {
            image:image4,
            title:"Gleamads",
            link:'https://gleamads.com',
            bg: 'linear-gradient(160deg, #181818, #202020, rgba(0, 204, 204, 0.20))',
            glow: { background: 'linear-gradient( 90deg, rgba(0,204,204,0) 0%, rgba(0,204,204,1) 50%, rgba(0,204,204,0) 100% )', boxShadow: '0 0 12px rgba(0,204,204,0.9), 0 0 24px rgba(0,204,204,0.6)' },
            iframe: <iframe
            style={{width: '100%', height: '100%', border: 'none'}} 
             src={`https://gleamads.com/offerwall/4sf3dj2wljvmapv2nat3bmgbl7wv04/${userId}`}></iframe>

        },


      {
      image:image10,
      title:"Notik",
      link:'https://notik.me',
      bg: 'linear-gradient(160deg, #181818, #202020, rgba(0,162,255,0.2))',
  glow: { background: 'linear-gradient( 90deg, rgba(0,162,255,0) 0%, rgba(0,255,180,1) 50%, rgba(0,255,180,0) 100% )', boxShadow: '0 0 12px rgba(0,255,180,0.9), 0 0 24px rgba(0,162,255,0.5)' },
      iframe: <iframe 
      src={`https://notik.me/coins?api_key=UFkpUui1jDH7eNccoUP0ZxNaG12KYfTK&pub_id=iivJLe&app_id=22Zjg4GEN6&user_id=${userId}`} style={{width: '100%', height: '100%', border: 'none'}}>

      </iframe>
      },


      {
      image:image5,
      title:"Offery",
      link:'https://offery.io',
      bg: 'linear-gradient( 160deg, #181818,   #202020,  rgba(0, 102, 204, 0.20)  )',
  glow: { background: 'linear-gradient( 90deg, rgba(0,102,204,0) 0%, rgba(0,102,204,1) 50%, rgba(0,102,204,0) 100% )', boxShadow: '0 0 12px rgba(0, 102, 204, 0.9), 0 0 24px rgba(0, 102, 204, 0.6)' },
      iframe: <iframe   style={{width: '100%', height: '100%', border: 'none'}}  scrolling="yes" frameborder="0" src={`https://offery.io/offerwall/uwqswobkiw5smjwb1pv9v1hsgyvdtz/${userId}`}/>

    },
    {
      image:image7,
      title:"Admantium",
      link:'https://wall.admantium.net',
      bg: 'linear-gradient( 160deg, #181818,   #202020, rgba(0,109,152, 0.20)  )',
  glow: { background: 'linear-gradient(90deg, rgba(0,110,152,0.0), rgba(0,110,152,0.95), rgba(0,110,152,0.0))', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
      iframe: <iframe   style={{width: '100%', height: '100%', border: 'none'}}  scrolling="yes"
       frameborder="0" src={`https://wall.admantium.net/wall?apiKey=68af5129a960b990347717&userId=${userId}`}/>

    },
  //   {
  //     image:image6,
  //     title:"admantum",
  //     link:'https://www.admantum.com',
  //     bg: 'linear-gradient( 160deg, #181818,   #202020, rgba(0,109,152, 0.20)  )',
  // glow: { background: 'linear-gradient( 90deg, rgba(0,109,152,0) 0%, rgba(0,109,152,1) 50%, rgba(0,109,152,0) 100% )', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
  //     iframe: <iframe   style={{width: '100%', height: '100%', border: 'none'}}  scrolling="yes"
  //      frameborder="0" src={`https://www.admantum.com/offers?appid=49243&uid=${userId}`}/>

  //   },
    {
      image:image9,
      title:"adspiritmedia",
      link:'https://www.adspiritmedia.com',
     bg: 'linear-gradient( 160deg, #181818,   #202020, rgba(0,109,152, 0.20)  )',
  glow: { background: 'linear-gradient( 90deg, rgba(0,109,152,0) 0%, rgba(0,109,152,1) 50%, rgba(0,109,152,0) 100% )', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
      iframe: <iframe   style={{width: '100%', height: '100%', border: 'none'}}  scrolling="yes"
       frameborder="0" src={`https://offerwall.adspiritmedia.com/10356/${userId}`}/>

    },
    {
      image:'https://revtoo.com/assets/offerwall/images/revtoo-dark.svg',
      title:"revtoo",
      link:'https://revtoo.com',
      bg: 'linear-gradient( 180deg, rgb(24, 24, 24), rgb(32, 32, 32), rgb(92 225 230 / 36%))',
      glow: { background: 'linear-gradient( 90deg, rgba(0,109,152,0) 0%, rgba(0,109,152,1) 50%, rgba(0,109,152,0) 100% )', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
      iframe: <iframe   style={{width: '100%', height: '100%', border: 'none'}}  scrolling="yes"
      frameborder="0" src={`https://revtoo.com/offerwall/fsjf4n8wj6b78ejh2kk9b4l5jwrexf/${userId}`}/>

    },
    //    {
    //   image:'https://www.prizesloot.net/dashboard/assets/images/brand/logo-3.png',
    //   title:"prizesloot",
    //   link:'https://prizesloot.net',
    //   bg: 'linear-gradient( 160deg, #181818,   #202020, rgba(0,109,152, 0.20)  )',
    //   glow: { background: 'linear-gradient( 90deg, rgba(0,109,152,0) 0%, rgba(0,109,152,1) 50%, rgba(0,109,152,0) 100% )', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
    //   iframe: <iframe   style={{width: '100%', height: '100%', border: 'none'}}  scrolling="yes"
    //   frameborder="0" src={`https://prizesloot.net/iframe?app_id=187&user_id${userId}`}/>

    // },
    {
      image:'https://adswedmedia.com/asset/storage/photos/logo-img.png',
      title:"adswedmedia",
      link:'https://adswedmedia.com',
      bg: 'linear-gradient( 160deg, #181818,   #202020, rgba(0,109,152, 0.20)  )',
      glow: { background: 'linear-gradient( 90deg, rgba(0,109,152,0) 0%, rgba(0,109,152,1) 50%, rgba(0,109,152,0) 100% )', boxShadow: '0 0 12px rgba(0,109,152, 0.9), 0 0 24px rgba(0,109,152, 0.6)' },
      iframe: <iframe   style={{width: '100%', height: '100%', border: 'none'}}  scrolling="yes"
      frameborder="0" src={`https://adswedmedia.com/offer/Lx8Ac8/${userId}`}/>

    },
  //  {
  //     image:image11,
  //     title:"Admantium",
  //     link:'https://www.admantum.com',
  //     bg: 'linear-gradient(to top, rgb(9 115 204 / 45%), rgba(17, 153, 142, 0.0666666667))',
  //     iframe: <iframe   style={{width: '100%', height: '100%', border: 'none'}}  scrolling="yes"
  //      frameborder="0" src={`https://offerwall.adspiritmedia.com/10356/${userId}`}/>

  //   },

    ];
 const scrollRef = useRef();
 // dragging state refs
 const isDownRef = useRef(false);
 const startXRef = useRef(0);
 const scrollLeftRef = useRef(0);
 const isDraggingRef = useRef(false);

 // new: modal state for partner iframe
 const [activePartner, setActivePartner] = useState(null);
 // blocked modal when country mismatch
 const [blockedModal, setBlockedModal] = useState({ open: false, message: '' });

 // Resolve client's country using ipwho.is with graceful fallback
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

 // user level and required levels mapping
 const { user } = useAuth();
 const userBalance = Number((user?.wallet ?? user?.total_earnings ?? 0)) || 0;
 const userLevel = Math.max(0, Math.floor(userBalance / 10));
 const levels = { 
   mobivortex: 0, 
   clickwall: 0, 
   Excentiv: 0, 
   Bitcotasks: 0, 
   Pubscale: 0, 
   Gleamads: 0, 
   Notik: 0, 
   Offery: 0, 
   Admantium: 0,
   Admantum: 0,
   Asmwall:0,
   Torox:0,
   adswedmedia:0,
   revtoo:0,
   adspiritmedia:0,
   Rrevlum:0,
    monlix:0,
 };
 const items = useMemo(() => partners.map(p => ({
   ...p,
   level: (typeof p.level === 'number' ? p.level : (levels[p.title] ?? levels[p.title?.toLowerCase?.()] ?? 0))
 })), [partners]);

    var settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 1,
        initialSlide: 3,
        arrows: false, // سنستخدم أسهم مخصصة
        
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: false,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    initialSlide: 0
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                            initialSlide: 3,

                }
            }
        ]
    };

    // close modal on Esc
    useEffect(() => {
      const onKey = (e) => {
        if (e.key === 'Escape') setActivePartner(null);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, []);

    // close when clicking anywhere inside the phone container but outside the iframe (.phone-screen)
    const handlePhoneClick = (e) => {
      // if click is outside the actual screen area, close modal
      if (!e.target.closest('.phone-screen')) {
        setActivePartner(null);
      }
    };
  
  return (
    <div className='OfferPartners container'> 
      <div className="headIcon">
        <div className="text">
            <MdGames />
            <h2>Offer partners</h2>
        </div>
      <div className="arrows">
          <button
            className="arrow arrow-left"
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const amount = el.clientWidth * 0.6; // scroll by portion of container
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
        {/* draggable horizontal scroll container (mouse/touch drag) */}
        <div
          className="partners-scroll"
          ref={scrollRef}
          // onPointerDown={(e) => {
          //   // only intercept mouse drags; allow touch to use native scrolling on mobile
          //   if (e.pointerType && e.pointerType !== 'mouse') return;
          //   isDownRef.current = true;
          //   startXRef.current = e.clientX || 0;
          //   scrollLeftRef.current = scrollRef.current ? scrollRef.current.scrollLeft : 0;
          //   isDraggingRef.current = false;
          //   // add dragging class to prevent text selection
          //   scrollRef.current && scrollRef.current.classList.add('dragging');
          //   // capture pointer for consistent events
          //   try { e.target.setPointerCapture && e.target.setPointerCapture(e.pointerId); } catch (err) {}
          // }}
          onPointerMove={(e) => {
            if (e.pointerType && e.pointerType !== 'mouse') return; // ignore touch
            if (!isDownRef.current || !scrollRef.current) return;
            const x = e.clientX || 0;
            const walk = (startXRef.current - x);
            if (Math.abs(walk) > 5) isDraggingRef.current = true;
            scrollRef.current.scrollLeft = scrollLeftRef.current + walk;
          }}
          // onPointerUp={(e) => {
          //   if (e.pointerType && e.pointerType !== 'mouse') return;
          //   isDownRef.current = false;
          //   // restore
          //   scrollRef.current && scrollRef.current.classList.remove('dragging');
          //   try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (err) {}
          //   // small timeout to avoid click firing right after drag
          //   setTimeout(() => { isDraggingRef.current = false; }, 50);
          // }}
          onPointerCancel={(e) => {
            if (e.pointerType && e.pointerType !== 'mouse') return;
            isDownRef.current = false;
            scrollRef.current && scrollRef.current.classList.remove('dragging');
            try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (err) {}
            isDraggingRef.current = false;
          }}
        >
          {items.slice(0, partners.length).map((item, index) => (
            <div key={index} className="partner-item">
              {/* prevent navigation, open modal instead. Ignore clicks when dragging */}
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
                  // Check client country before opening iframe/modal
                  const clientCountry = await resolveClientCountry();
                  const userCountry = (user?.country_code || '')?.toString()?.toUpperCase() || null;
                  if (userCountry && clientCountry && userCountry !== clientCountry) {
                    setBlockedModal({ open: true, message: `Your account country is ${userCountry} but your current location appears to be ${clientCountry}. Disable VPN or connect from your country to open this partner.` });
                    return;
                  }
                  setActivePartner(item);
                }}
                className={`partner-link ${userLevel < (item.level || 0) ? 'locked' : ''}`}
                style={{
                  background: item.bg || 'transparent',
                }}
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

      {/* Modal for iframe displayed in styled modal (new design) */}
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
                      // check client country before opening externally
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
  )
}