import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React, { useRef } from 'react'
import NavBar from '../NavBar/NavBar'
import { DiAndroid } from 'react-icons/di'
import { IoIosDesktop } from 'react-icons/io'
import { FaApple, FaChevronLeft, FaChevronRight, FaFire } from 'react-icons/fa6'
import OfferCart from '../OfferCart/OfferCart'
import Slider from "react-slick";
import './Earn.css';
import { Link } from "react-router-dom";
import Surveys from "../Surveys/Surveys";
import OfferPartners from "../OfferPartners/OfferPartners";
import Footer from '../Footer/Footer';
import offer1 from '../../Assets/offers/offer1.png';
import offer2 from '../../Assets/offers/offer2.png';
import offer3 from '../../Assets/offers/offer3.png';
export default function Earn() {
    const offers=[
        {
            image:offer1,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer2,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer3,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
             {
            image:offer1,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer2,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer3,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
     
                {
            image:offer1,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer2,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer3,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
     
                {
            image:offer1,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer2,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer3,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
     
                {
            image:offer1,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer2,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
        {
            image:offer3,
            title:"Mobile Game Testing",
            task:"Play new games",
            price:"$25.50",
            rate:"4.6",
        },
     

    ]
    
    const sliderRef = useRef();

    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 7,
        slidesToScroll: 1,
        initialSlide: 0,
        arrows: false, // سنستخدم أسهم مخصصة
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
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
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

  return (
    <div className='Earn'>
      <NavBar/>
      <div className="container">
        <div className="head">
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
        </div>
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
                        
                        {offers.map((item, index) => (
                            <div key={index} >
                                <OfferCart className="offerItem" image={item.image} name={item.title} task={item.task} price={item.price} rate={item.rate} />
                            </div>
                        ))}
                    </Slider>
                </div>
      </div>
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


