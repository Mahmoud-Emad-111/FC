import React from 'react'
import image1 from '../../Assets/BestCart/image1.png'
import image2 from '../../Assets/BestCart/image2.png'
import image3 from '../../Assets/BestCart/image3.png'
import icon1 from '../../Assets/BestCart/icon1.png'
import icon2 from '../../Assets/BestCart/icon2.png'
import icon3 from '../../Assets/BestCart/icon3.png'
import icon4 from '../../Assets/BestCart/icon4.png'
import icon5 from '../../Assets/BestCart/icon5.png'
import icon6 from '../../Assets/BestCart/icon6.png'
import icon7 from '../../Assets/BestCart/icon7.png'
import './BestCart.css';

export default function BestCart() {
  // بيانات البطاقات
  const cartItems = [
    {
      title: "Play games",
      description: "In order to attract more players, gaming companies want to pay you to play their games. Let's play!",
      earnText: "Earn per game",
      price: "$0.50 - $120",
      mainImage: image1,
      icons: [
        { className: "icon1", image: icon1 },
        { className: "icon2", image: icon2 },
        { className: "icon3", image: icon3 }
      ]
    },
    {
      title: "Play games",
      description: "In order to attract more players, gaming companies want to pay you to play their games. Let's play!",
      earnText: "Earn per game",
      price: "$0.50 - $120",
      mainImage: image2,
      icons: [
        { className: "icon1", image: icon4 },
        { className: "icon4", image: icon5 }
      ]
    },
    {
      title: "Play games",
      description: "In order to attract more players, gaming companies want to pay you to play their games. Let's play!",
      earnText: "Earn per game",
      price: "$0.50 - $120",
      mainImage: image3,
      icons: [
        { className: "icon1", image: icon6 },
        { className: "icon4", image: icon7 }
      ]
    }
  ];

  return (
    <div className='BestCart'>
      <div className='head'>
        <h1><span>Best</span> ways to earn</h1>
      </div>
      <div className="top">
        {cartItems.map((item, index) => (
          <div className="BestItem cart_dark" key={index}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <p>{item.earnText}</p>
            <h1>{item.price}</h1>
            <div className="image">
              <div className="main-image">
                <img src={item.mainImage} alt={`${item.title} ${index + 1}`} />
              </div>
              
              {item.icons.map((icon, iconIndex) => (
                <div className={icon.className} key={iconIndex}>
                  <img src={icon.image} alt={`Icon ${iconIndex + 1}`} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}