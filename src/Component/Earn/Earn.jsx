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
import SEOHead from '../../components/SEO/SEOHead';
import { seoConfig, structuredDataTemplates } from '../../components/SEO/seoConfig';

import https from "../https";
import { FaApple, FaChevronLeft, FaChevronRight, FaFire, FaStar } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function Earn() {

    const sliderRef = useRef();

    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 9, // زيادة عدد العناصر المعروضة
        slidesToScroll: 1,
        initialSlide: 0,
        arrows: false,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 7,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 6,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            }
            
        ]
    };

    const [Offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOffer, setSelectedOffer] = useState(null);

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
            } else if (platform.includes('Linux') || device_os.includes('linux')) {
                device_os = 'linux'; // نسيبه linux
            } else if (/Android/i.test(userAgent)) {
                device_os = 'android';
            } else if (/iPhone|iPad|iPod/i.test(userAgent)) {
                device_os = 'ios';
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
                setOffers(res.data?.data || []);
            } catch (err) {
                console.error('Error fetching offers:', err);
                setOffers([]);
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
            stars.push(<FaStar key={i} className="star" />);
        }
        if (halfStar) {
            stars.push(<FaStar key="half" className="star half" />);
        }
        return stars;
    };

    // Skeleton array for loading state
    const skeletonArray = Array(8).fill(0);

    const breadcrumbs = [
        { name: "Home", url: "/" },
        { name: "Earn", url: "/earn" }
    ];

    const structuredData = [
        structuredDataTemplates.website,
        structuredDataTemplates.breadcrumbList(breadcrumbs)
    ];

    return (
        <div className='Earn'>
            <SEOHead
                {...seoConfig.earn}
                structuredData={structuredData}
            />
            <NavBar />
            <div className="container">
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
                    {loading ? (
                        <div style={{ padding: "20px 0" }}>
                            <Slider {...settings}>
                                {skeletonArray.map((_, idx) => (
                                    <div key={idx} style={{ padding: "0 8px" }}>
                                        <Skeleton height={220} width={145} borderRadius={16} highlightColor='#141524'  baseColor="#252539" />
                                       
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    ) : (
                        <Slider ref={sliderRef} {...settings}>
                            {(Offers || []).map((item, index) => (
                                <div key={index} onClick={() => setSelectedOffer(item)} className="cursor-pointer">
                                    <OfferCart
                                        className="offerItem"
                                        image={item.image_url}
                                        name={item.name}
                                        price={item.payout ? `$${(item.payout / 100).toFixed(2)}` : ""}
                                        task={item.categories}
                                        rate={item.rate}
                                    />
                                </div>
                            ))}
                        </Slider>
                    )}
                </div>
            </div>
            {/* Modal */}
            {selectedOffer && (
                <div className="offer-modal-overlay">
                    <div className="offer-modal">
                        <div className="head-model">
                            <h2 className="offer-modal-title">{selectedOffer.name}</h2>
                            <button className="offer-modal-close" onClick={() => setSelectedOffer(null)} aria-label="Close">
                                <FaTimes />
                            </button>
                        </div>
                        <div className="offer-modal-bg-overlay">
                            <img src={selectedOffer.image_url} alt={selectedOffer.title} className="offer-modal-bg" />
                            <img src={selectedOffer.image_url} alt={selectedOffer.title} className="offer-modal-img" />
                            <FaApple className="offer-modal-appicon" />
                        </div>
                        <div className="offer-modal-price">
                            <h3>{selectedOffer.payout}</h3>
                            <div className="offer-modal-rating">
                                {renderStars(selectedOffer.rate)}
                                <span className="offer-modal-rating-num">{selectedOffer.rate}</span>
                            </div>
                        </div>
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
                    </div>
                </div>
            )}
            <Surveys />
            <OfferPartners />
            <br />
            <br />
            <br />
            <br />
            {/* <br />
            <br />
            <br />
            <Footer /> */}
        </div>
    )
}


