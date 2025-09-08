import React from 'react'
import './Hero.css';
import HomeVideo from '../HomeVideo/HomeVideo';

export default function Hero() {
    // Array of 3 items with the specified properties

    return (
        <div className='hero'>
            <div className="hero_image"></div>
            <h1><span>Get paid</span> for testing apps, games & surveys</h1>
            <div className='hero_text'>
                <p >Earn up to <span>$119.47</span> per offer</p>
                <p className='typeP'><span>233</span> available offers now</p>
            </div>

            
        </div>
    )
}