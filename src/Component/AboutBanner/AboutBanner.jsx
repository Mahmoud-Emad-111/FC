import React from 'react'
import { FaCircleDollarToSlot, FaHandHoldingDollar } from 'react-icons/fa6'
import './AboutBanner.css';
import { ImDropbox } from 'react-icons/im';

export default function AboutBanner() {
  // بيانات المزايا
  const benefits = [
    {
      icon: <FaHandHoldingDollar />,
      title: "Highest payouts",
      description: "Earn way more than on other sites. It's our goal to help you make as much money as possible."
    },
    {
      icon: <FaCircleDollarToSlot />,
      title: "Instant cashouts",
      description: "Need your earnings now? No problem. You can withdraw them almost instantly starting at $2,00."
    },
    {
      icon: <ImDropbox />,
      title: "Daily bonuses",
      description: "Climb the daily bonus ladder, reach the leaderboard, or start a streak to earn extra rewards, for free."
    }
  ];

  return (
    <div className='AboutBanner'>
      <div className="container">
        <div className="head">
          <h1>We're the #1 site to make money. <span>Here's why</span></h1>
        </div>
        
        <div className='items'>
          {benefits.map((benefit, index) => (
            <div className='item cart_dark' key={index}>
              <div className="icon">{benefit.icon}</div>
              <h2>{benefit.title}</h2>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
