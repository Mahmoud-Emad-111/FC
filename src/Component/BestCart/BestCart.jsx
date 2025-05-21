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
  return (
    <div className='BestCart'>
        <div className='head'>
            <h1><span>Best</span> ways to earn</h1>
        </div>
        <div className="top">
            <div className="BestItem BestItem1 ">
                <h2>Play games</h2>
                <p>In order to attract more players, gaming companies want to pay you to play their games. Let’s play!</p>
                <p>Earn per game</p>
                <h1>$0.50 - $120</h1>
                <div className="image">
                    <div className="image1 main-image">
                        <img src={image1} alt=""  />

                    </div>

                    <div className="icon1">
                        <img src={icon1} alt=""  />
                    </div>
               
                    <div className="icon2">
                        <img src={icon2} alt=""  />
                    </div>
               
                    <div className="icon3">
                        <img src={icon3} alt=""  />
                    </div>
               
               
               
                </div>
            </div>
                <div className="BestItem">
                    <h2>Play games</h2>
                    <p>In order to attract more players, gaming companies want to pay you to play their games. Let’s play!</p>
                    <p>Earn per game</p>
                    <h1>$0.50 - $120</h1>
                    <div className="image">
                        <div className="main-image">
                            <img src={image2} alt="" />

                        </div>
                  <div className="icon1">
                        <img src={icon4} alt=""  />
                    </div>
               
                    <div className="icon4">
                        <img src={icon5} alt=""  />
                    </div>
                
                    </div>
                </div>
        
        
                <div className="BestItem">
                    <h2>Play games</h2>
                    <p>In order to attract more players, gaming companies want to pay you to play their games. Let’s play!</p>
                    <p>Earn per game</p>
                    <h1>$0.50 - $120</h1>
                <div className="image">
                    <div className="main-image">
                        <img src={image3} alt="" />

                    </div>

                     <div className="icon1">
                        <img src={icon6} alt=""  />
                    </div>
               
                    <div className="icon4">
                        <img src={icon7} alt=""  />
                    </div>
                </div>
            
            
            
            
            </div>
        
        
        
        </div>
    </div>
  )
}
