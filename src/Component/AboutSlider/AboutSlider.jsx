import React, { useState, useEffect, useRef } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './AboutSlider.css';
import { IoStarSharp } from "react-icons/io5";


export default function AboutSlider() {
    const data = [
        {
            title:'DumBucks.Com for the W!',
            text:'Honestly so thankful for sites like this! I have a full time job and it’s still hard to make ends meet. The extra $700 odd dollars I have earned on DumBucks.com has literally helped me pay bills! Thought it was fake/scam at first then got my first cash out to',
            user:'BOnTheKeyZ',
            stars: 5,
            timeAgo: '3 years ago'
        },
        {
            title:'The best there is, the best there was, and the best there',
            text:'DumBucks.com is the best crypto/rewards earning site on the planet. There is absolutely no comparison. I\'ve tried them all and never went anywhere else since. I\'ve earned over 1500 dollars in about six months or so. That\'s all I have to say about that.',
            user:'Tyler Henson',
            stars: 5,
            timeAgo: '3 years ago'
        },
        {
            title:'$1,000 dollars in 5 months',
            text:'I have made almost $1,000 dollars on DumBucks and I started in November. This is a legit way to make extra cash in',
            user:'Trey Jackson',
            stars: 5,
            timeAgo: '3 years ago'
        },
        {
            title:'Nice website',
            text:'In my opinion DumBucks is a nice website, i earnt 630 dollars so far. You can earn coins from surveys, games and much',
            user:'Puntiglio2',
            stars: 5,
            timeAgo: '3 years ago'
        },
        {
            title:'Instant cashouts that actually',
            text:'Instant cashouts that actually work with bunch of hoops to jump through and mo offers have paid without having to conta',
            user:'Tim',
            stars: 5,
            timeAgo: '2 years ago'
        }
    ];

    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: false,
      autoplaySpeed: 5000,
      nextArrow: <SampleNextArrow />,
      prevArrow: <SamplePrevArrow />,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            dots: true,
          }
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1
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

    function SampleNextArrow(props) {
      const { className, style, onClick } = props;
      return (
        <div
          className={className}
          style={{ ...style, display: "block", background: "rgba(42, 42, 74, 0.8)", borderRadius: "5px", padding: "5px" }}
          onClick={onClick}
        />
      );
    }

    function SamplePrevArrow(props) {
      const { className, style, onClick } = props;
      return (
        <div
          className={className}
          style={{ ...style, display: "block", background: "rgba(42, 42, 74, 0.8)", borderRadius: "5px", padding: "5px" }}
          onClick={onClick}
        />
      );
    }
    
    return (
        <div className="AboutSlider">
            <h2>Everyone's talking about DumBucks</h2>
            <Slider {...settings} >
                {data.map((item, index) => (
                    <div className="slider-item cart_dark" key={index}>
                        <div className="stars">
                            {[...Array(item.stars)].map((_, i) =>           <IoStarSharp key={index} />)}
                        </div>
                        <h4>{item.title}</h4>
                        <p className="review-text">{item.text}</p>
                        <div className="user-info">
                            <span className="user">{item.user}</span>
                            <span className="time-ago">{item.timeAgo}</span>
                        </div>
                    </div>
                ))}
            </Slider>
            {/* <a href="#" className="trustpilot-link">See our 218,826 reviews on Trustpilot</a>
            <button className="start-earning-button">Start earning now</button> */}
        </div>
    )
};