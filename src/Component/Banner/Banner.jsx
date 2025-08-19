import React from 'react'
import { FaFire, FaRocket } from 'react-icons/fa6'
import './Banner.css';
export default function Banner() {
  return (
    <div className='Banner'>
      <div className="BannerContent">
        <div className='Banner_item'>
            <h1><FaRocket /> 17m 12s</h1>
            <p>Average time until user makes first cashout</p>
        </div>
        
        <div className='Banner_item item2'>
            <h1><FaFire  /> $38</h1>
            <p>Average money earned by users yesterday</p>
        </div>
        
        <div className='Banner_item'>
            <h1>$50,000,000+</h1>
            <p>Total amount earned on DumBucks</p>
        </div>
      
      </div>
    </div>
  )
}
