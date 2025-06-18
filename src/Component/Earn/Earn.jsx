import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useEffect, useRef, useState } from 'react'
import NavBar from '../NavBar/NavBar'
import { DiAndroid } from 'react-icons/di'
import { IoIosDesktop } from 'react-icons/io'
import OfferCart from '../OfferCart/OfferCart'
import Slider from "react-slick";
import './Earn.css';
import { Link } from "react-router-dom";
import Surveys from "../Surveys/Surveys";
import OfferPartners from "../OfferPartners/OfferPartners";
import Footer from '../Footer/Footer';

import https from "../https";
import { FaApple, FaChevronLeft, FaChevronRight, FaFire, FaStar } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
export default function Earn() {

    const sliderRef = useRef();

    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 7,
        slidesToScroll: 2,
        initialSlide: 0,
        arrows: false, // سنستخدم أسهم مخصصة
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 2,
                    infinite: true,
                    dots: false,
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
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    const [Offers, setOffers] = useState([]);
    const [DeviceType, setDeviceType] = useState();
    const [selectedOffer, setSelectedOffer] = useState(null);

    useEffect(() => {
        // دالة لجلب معلومات الجهاز
        const getDeviceInfo = () => {
            const userAgent = navigator.userAgent;
            const platform = navigator.platform || "Unknown";
            const device_type = /Mobi|Android/i.test(userAgent) ? "mobile" : "desktop";
            const device_os = navigator.userAgentData?.platform || platform;
            return {
                device_type,
                device_name: platform,
                device_os,
                user_agent: userAgent
            };
        };

        // دالة لجلب الدولة و ip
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
        
        // دالة رئيسية لجمع وإرسال البيانات
        const sendDeviceData = async () => {
            const device = getDeviceInfo();
            const location = await getLocationInfo();
            const payload = { ...device, ...location };

            try {
                const res = await https.post('/Offers/Get', payload);
                setOffers(res.data.data);
                // console.log(res.data.data);
                
            } catch (err) {
                console.error("API Error:", err);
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
            stars.push(<FaStar key={i} className="star" />);
        }
        if (halfStar) {
            stars.push(<FaStar key="half" className="star half" />);
        }
        return stars;
    };
        console.log(Offers);

  return (
    <div className='Earn'>
      <NavBar/>
      <div className="container">
        {/* <div className="head">
            <div className="text">
                <h3>Earn</h3>
                <span>on</span>
               
            </div>
             <div className="system-filter">
                    <div className="item">
                        <label htmlFor="android"><DiAndroid /> Android</label>
                        <input type="checkbox" id='android' defaultChecked className="custom-checkbox"  name='Android' />
                    </div>
                    <div className="item">
                        <label htmlFor="ios"><FaApple /> iOS</label>
                        <input type="checkbox" id='ios'defaultChecked  className="custom-checkbox" name='iOS' />
                    </div>
                    <div className="item">
                        <label htmlFor="Desktop"><IoIosDesktop /> Desktop</label>
                        <input type="checkbox" id='Desktop' defaultChecked className="custom-checkbox" name='Desktop' />
                    </div>
                </div>    
        </div> */}
        <div className="offers">
              <div className="LinkOffers">
                <div className="head_offer">
                  <FaFire />
                  <h2>gaming offers</h2>
                </div>
                <div className="arrows">
                    <Link to='/offers'>view All</Link>
                    <div className="slider-arrows">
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
                
              </div>
                    <Slider ref={sliderRef} {...settings}>
                        
                        {Offers.map((item, index) => (
                            <div key={index} onClick={() => setSelectedOffer(item)} className="cursor-pointer">
                                <OfferCart className="offerItem" image={item.image_url} name={item.name} price={item.payout} task={item.categories} rate={item.rate} />
                            </div>
                        ))}
                    </Slider>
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
                  {/* Title & App Icon */}
            
                  {/* Price & Reward */}
                  <div className="offer-modal-price">
                      <h3>{selectedOffer.price}</h3>
                    <div className="offer-modal-rating">
                      {renderStars(selectedOffer.rate)}
                      <span className="offer-modal-rating-num">{selectedOffer.rate}</span>
                     </div>
                  </div>
                  {/* Rating */}
             
                  {/* Play and Earn Button */}
                  <Link to={selectedOffer.click_url} target="_blank" className="offer-modal-play-btn">
                      <h3>
                         Play and Earn

                      </h3>
                  </Link>

                    <div className="offer-modal-text">
                        <h4>description:</h4>
                        <p>{selectedOffer.description1}</p>
                        <p>{selectedOffer.description2}</p>
                        <p>{selectedOffer.description3}</p>
                    
                    </div>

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

               
                  {/* Reward Section */}
               
              </div>
          </div>
      )}
      <Surveys/>
      <OfferPartners/>
      <br />
      <br />
      <br />
      <br />
      <Footer/>
    </div>
  )
}


