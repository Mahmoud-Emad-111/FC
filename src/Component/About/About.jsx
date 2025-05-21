import React from 'react'
import { MdFullscreen } from 'react-icons/md'
import image from '../../Assets/About/About.png';
import image2 from '../../Assets/About/About2.png';
import image3 from '../../Assets/About/About3.png';
import './About.css';
import { GrCompliance } from 'react-icons/gr';
import { LuCircleDollarSign } from 'react-icons/lu';
export default function About() {
  return (
    <div className='About'>
        <div className="mainText">
            <div className="AboutText">
                <h1>Want to earn free cash within minutes?</h1>
                <h1>Here’s how</h1>
                <button>Start earning now </button>
            </div>

        </div>

        <div className="AboutItmes">

        <div className="AboutImage">
            <div className="icon">
                <MdFullscreen  />
                <h2>1. Choose an offer</h2>

            </div>
            <p>Take your pick from the tasks on the earn page. We list the best offers from companies who want to advertise their apps, surveys, and products.</p>
            <div className="image">
                <img src={image} alt="" />
            </div>
        
        </div>


        <div className="AboutImage">
            <div className="icon">
                <GrCompliance   />
                <h2>2. Complete the offer</h2>

            </div>
            <p>Most offers are very simple and have already earned money for thousands of people. Most offers take around 5-10 minutes to complete.</p>
            <div className="image">
                <img src={image2} alt="" />
            </div>
        
        </div>


        <div className="AboutImage">
            <div className="icon">
                <LuCircleDollarSign    />
                <h2>3. Get paid</h2>

            </div>
            <p>For each task you complete, you’ll be rewarded with coins: 1000 coins = $1,00. Cashout the coins and get your hands on your free cash!</p>
            <div className="image">
                <img src={image3} alt="" />
            </div>
        
        </div>


        </div>
    </div>
  )
}
