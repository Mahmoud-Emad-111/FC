import React, { useRef } from 'react'
import { MdGames } from 'react-icons/md'
import './OfferPartners.css';
import image1 from '../../Assets/partners/1.png';
import image2 from '../../Assets/partners/2.png';
import image4 from '../../Assets/partners/4.png';
import image5 from '../../Assets/partners/5.png';
import image6 from '../../Assets/partners/6.png';
import image7 from '../../Assets/partners/7.png';
import image8 from '../../Assets/partners/8.png';
import image9 from '../../Assets/partners/9.png';
import image10 from '../../Assets/partners/10.png';
import { Link } from 'react-router-dom';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
export default function OfferPartners() {
    const partners=[
        {
            image:image1,
            title:"AdGaye",
            link:'https://timewall.io/',        
    
        },
        
        {
            image:image2,
            title:"TimeWall",
            link:'https://timewall.io/',        
    
        },
        {
            image:image4,
            title:"MyChips",
            link:'https://timewall.io/',        
    
        },
        {
            image:image5,
            title:"Torox",
            link:'https://timewall.io/',        
    
        },
        {
            image:image6,
            title:"Lootably",
            link:'https://timewall.io/',        
    
        },
        {
            image:image7,
            title:"TimeWall",
            link:'https://timewall.io/',        
    
        },
        {
            image:image8,
            title:"TimeWall",
            link:'https://timewall.io/',        
    
        },
        {
            image:image9,
            title:"TimeWall",
            link:'https://timewall.io/',        
    
        },
        {
            image:image10,
            title:"TimeWall",
            link:'https://timewall.io/',        
    
        },
        {
            image:image8,
            title:"TimeWall",
            link:'https://timewall.io/',        
    
        },
        {
            image:image9,
            title:"TimeWall",
            link:'https://timewall.io/',        
    
        },
        {
            image:image10,
            title:"TimeWall",
            link:'https://timewall.io/',        
    
        },


    ];
 const sliderRef = useRef();

    var settings = {
        dots: false,
        infinite: true,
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
                    slidesToShow: 3,
                    slidesToScroll: 1
                }
            }
        ]
    };
  return (
    <div className='OfferPartners container'> 
      <div className="headIcon">
        <div className="text">

            <MdGames />
            <h2>featured Surveys</h2>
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
        {
            // partners.map( (item, index) => (
            //     <Link key={index} to={item.link}>
            //         <img src={item.image} alt="" />
            //             <p>
            //             {item.title}

            //             </p>
            //         <div className="rate">
            //             <FaStar />
            //             <FaStar />
            //             <FaStar />
            //             <FaStar />
            //             <FaStar />
                        
            //         </div>
            //     </Link>
            // ))

            <Slider ref={sliderRef} {...settings}>
                
                {partners.map((item, index) => (
                    <div key={index} >
                        <Link to={item.link}>
                            <img src={item.image} alt="" />
                                <p>
                                {item.title}

                                </p>
                            <div className="rate">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                
                                </div>
                        </Link>
                    </div>
                ))}
            </Slider>

        }
      </div>
    </div>
  )
}
