import React, { useState } from 'react'
import NavBar from '../NavBar/NavBar'
import { DiAndroid } from 'react-icons/di'
import { FaApple } from 'react-icons/fa6'
import { IoIosDesktop, IoMdSearch } from 'react-icons/io'
import './Offers.css';
import offer1 from '../../Assets/offers/offer1.png';
import offer2 from '../../Assets/offers/offer2.png';
import offer3 from '../../Assets/offers/offer3.png';
import OfferCart from '../OfferCart/OfferCart'
import Footer from '../Footer/Footer'
export default function Offers() {
  const [sort, setSort] = useState('highest');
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
  return (
    <div className='Offers'>
        <NavBar/>
        <div className="container">
              <div className="head">
                         <div className="system-filter">
                        <div className="text">
                            <h3>Earn</h3>
                            <span>on</span>
                        </div>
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
                                <div className="itemSearch">
                                    <input type="text" placeholder='Search' />
                                    <button><IoMdSearch /></button>
                                </div>
                            </div>
                            <div className="Sort">
                              <select
                                value={sort}
                                onChange={e => setSort(e.target.value)}
                                className="sort-select"
                              >
                                <option value="highest">Highest Reward</option>
                                <option value="lowest">Lowest Reward</option>
                                <option value="popular">Most Popular</option>
                              </select>
                            </div>    
                    </div>

                <div className="offers-content">
                      {offers.map((item, index) => (
                        <div key={index} >
                            <OfferCart className="offerItem" image={item.image} name={item.title} task={item.task} price={item.price} rate={item.rate} />
                        </div>
                    ))}
                </div>
        </div>
        <br />
        <br />
        <Footer/>
    </div>
  )
}
