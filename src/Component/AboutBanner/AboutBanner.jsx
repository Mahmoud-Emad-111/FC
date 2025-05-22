import React from 'react'
import { FaCircleDollarToSlot, FaHandHoldingDollar } from 'react-icons/fa6'
import './AboutBanner.css';
import { ImDropbox } from 'react-icons/im';
export default function AboutBanner() {
  return (
    <div className='AboutBanner'>
        <div className="head">
            <h1>We’re the #1 site to make money. <span>Here’s why</span></h1>
            <div className='items'>
                <div className='item'>
                    <FaHandHoldingDollar />
                    <h1>Highest payouts</h1>
                    <p>Earn way more than on other sites. It’s our goal to help you make as much money as possible.</p>
                </div>

                <div className='item'>
                    <FaCircleDollarToSlot />
                    <h1>Instant cashouts</h1>
                    <p>Need your earnings now? No problem. You can withdraw them almost instantly starting at $2,00.</p>
                </div>

                <div className='item'>
                    <ImDropbox />
                    <h1>Daily bonuses</h1>
                    <p>Climb the daily bonus ladder, reach the leaderboard, or start a streak to earn extra rewards, for free.</p>
                </div>







            </div>
        </div>
    </div>
  )
}
