import React from 'react'
import './ProfileCart.css';
export default function ProfileCart(props) {
  return (
 
    <div className="stat-item" key={props.key}>
        <div className="stat-icon">
            {props.icon}
        </div>
        <div className='stat-title'>

            <div className="stat-value">{props.number}</div>
            <div className="stat-label">{props.title}</div>
        </div>

    </div>
  )
}
