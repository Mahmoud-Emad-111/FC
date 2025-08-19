import React from 'react'
import image1 from '../../Assets/slider/Litecoin.png';
import image2 from '../../Assets/slider/Visa.png';
import image3 from '../../Assets/slider/Bitcoin.png';
import image4 from '../../Assets/slider/Google-Play.png';
import image5 from '../../Assets/slider/AppleApple.png';
import image6 from '../../Assets/slider/Ethereum.png';
import image7 from '../../Assets/slider/Amazon.png';
import image8 from '../../Assets/slider/Spotify.png';
import image9 from '../../Assets/slider/Netflix.png';
import image10 from '../../Assets/slider/UberEats.png';
import './Slider.css'
export default function Slider() {
    const images=[
    
        image1,
        image2,
        image3,
        image4,
        image5,
        image6,
        image7,
        image8,
        image9,
        image10,
    ];
  return (
    <div className='slider'>
      <div className="head">
        <h1>Cashout via</h1>
      </div>
      <div className="items">
        {
            images.map( (image, index) => (
                <div key={index} className="item">
                    <img src={image} alt="" />
                </div>
            ))
        }
      </div>
    </div>
  )
}
