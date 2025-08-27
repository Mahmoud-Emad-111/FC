import React, { useRef, useState, useEffect } from 'react'
import { MdGames } from 'react-icons/md'
import './OfferPartners.css';
import image1 from '../../Assets/partners/mobivortex.png';
import image2 from '../../Assets/partners/Pubscale.png';
import image4 from '../../Assets/partners/Gleam.png';
import image5 from '../../Assets/partners/5.png';
import image6 from '../../Assets/partners/6.png';
import image7 from '../../Assets/partners/7.png';
import image8 from '../../Assets/partners/clickwall.png';
import image9 from '../../Assets/partners/9.png';
import image10 from '../../Assets/partners/10.png';
import { Link } from 'react-router-dom';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import { FaTimes } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';

export default function OfferPartners() {
    const partners=[
        {
            image:image1,
            title:"mobivortex",
            link:'https://timewall.io/',
            bg: 'linear-gradient(to top, rgb(76 72 112), rgba(17, 153, 142, 0.067))',
            iframe: <iframe 
                      src="https://vortexwall.com/ow/68a611a69a4744d0753be454/1" 
                      style={{width: '100%', height: '100%', border: 'none'}} 
                      title="Offer Wall"
                    />
        },
        {
            image:image8,
            title:"clickwall",
            link:'https://clickwall.net',
            bg: 'linear-gradient(to top, rgb(10 8 227 / 43%), rgba(17, 153, 142, 0.067))',
            iframe:<iframe 
                    style={{width: '100%', height: '100%', border: 'none'}} 
                    src="https://clickwall.net/app/iframe/10442/1">
                  </iframe>,
        },

        {
          image:'https://excentiv.com/images/app-logo.svg',
          title:"TimeWall",
          link:'https://excentiv.com',
          bg: 'linear-gradient(to top, rgb(15 195 87 / 43%), rgba(17, 153, 142, 0.0666666667))',
          iframe:<iframe 
                    style={{width: '100%', height: '100%', border: 'none'}} 
                    frameBorder="0" 
                    src="https://excentiv.com/offerwall/?userid=1&key=4DsP7EIJZF36BhjWYx5O">
                 </iframe>,  
        },
        {
            image:'https://bitcotasks.com/assets2/img/logo-nobg1.png',
            title:"Bitcotasks",
            link:'https://bitcotasks.com',
            bg: 'linear-gradient(to top, rgb(249 172 22 / 43%), rgba(17, 153, 142, 0.067))',
            iframe:<iframe
            style={{width: '100%', height: '100%', border: 'none'}} 
            frameborder="0" src="https://bitcotasks.com//offerwall/x0d8ss4ufq0yp1w64gh5b4ghd75f2v/1"></iframe>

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
            bg: 'linear-gradient(to top, rgb(36 196 185 / 43%), rgba(17, 153, 142, 0.067))',
            iframe:<iframe id="pubscale-wow-iframe" src="https://wow.pubscale.com?app_id=27027313&user_id=1"></iframe>
        },
        {
            image:image4,
            title:"Gleamads",
            link:'https://gleamads.com',
            bg: 'linear-gradient(to top, rgb(17 163 180 /43% ), rgba(17, 153, 142, 0.067))',
            iframe: <iframe
            style={{width: '100%', height: '100%', border: 'none'}} 
             src="https://gleamads.com/offerwall/4sf3dj2wljvmapv2nat3bmgbl7wv04/1"></iframe>

        },

    ];
 const sliderRef = useRef();

 // new: modal state for partner iframe
 const [activePartner, setActivePartner] = useState(null);

    var settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 1,
        initialSlide: 0,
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
                    slidesToScroll: 1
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
            <h2>offer partner</h2>
        </div>
            <div className="arrows">
                    <button
                        className="arrow arrow-left"
                        onClick={() => sliderRef.current.slickPrev()}
                        aria-label="Previous"
                    >
                        <FaChevronLeft />
                    </button>
                    <button
                        className="arrow arrow-right"
                        onClick={() => sliderRef.current.slickNext()}
                        aria-label="Next"
                    >
                        <FaChevronRight />
                    </button>
                </div>
      </div>
      <div className="PartnersContent">
            <Slider ref={sliderRef} {...settings}>
                {partners.map((item, index) => (
                    <div key={index}>
                        {/* prevent navigation, open modal instead */}
                        <a
                          href={item.link}
                          onClick={(e) => { e.preventDefault(); setActivePartner(item); }}
                          className="partner-link"
                          style={{
                            background: item.bg || 'transparent',
                            borderRadius: 12,
                            padding: 12,
                            color: '#fff',
                            textDecoration: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 8,
                            minHeight: 160
                          }}
                        >
                            <img src={item.image} alt={item.title} />
                            <p>{item.title}</p>
                            <div className="rate">
                                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                            </div>
                        </a>
                    </div>
                ))}
            </Slider>
      </div>

      {/* Modal for iframe displayed in styled modal (new design) */}
      {activePartner && (
        <div className="partner-modal-overlay" onClick={() => setActivePartner(null)}>
          <div className="partner-modal-container" onClick={(e) => e.stopPropagation()}>

            <header className="partner-modal-header">
              <div className="partner-left">
                <img src={activePartner.image} alt={activePartner.title} className="partner-thumb" />
                <div className="partner-meta">
                  <h3 className="partner-title">{activePartner.title}</h3>
                  <a className="partner-external" href={activePartner.link} target="_blank" rel="noopener noreferrer" aria-label="Open external">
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
    </div>
  )
}