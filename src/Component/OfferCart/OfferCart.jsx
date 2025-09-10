import React from 'react'
import { FaStar } from 'react-icons/fa6'
import './OfferCart.css';
import { IoPlayCircle } from 'react-icons/io5';
import { DiAndroid } from 'react-icons/di'
import { IoIosDesktop } from 'react-icons/io'
import { FaApple } from 'react-icons/fa'

export default function OfferCart(props) {

  // Helper to truncate name if more than 2 words
  const getDisplayName = (name) => {
    if (!name) return '';
    const words = name.split(' ');
    if (words.length > 2) {
      return words.slice(0, 2).join(' ') + '...';
    }
    return name;
  };

  const platformIcon = (platform) => {
    const p = (platform || '').toLowerCase();
    if (p.includes('android')) return <DiAndroid />;
    if (p.includes('ios') || p.includes('iphone') || p.includes('ipad')) return <FaApple />;
    return <IoIosDesktop />;
  };

  return (
    <div className='cart cart_dark_model'>
      <div className="image" style={{ position: 'relative' }}>
        {
          props.icon ? props.icon : <img src={props.image} alt="" />
        }
        {/* Platform badge top-right */}
        {/* {props.platform && (
          <div style={{
            position: 'absolute',
            top: 8,
            right: 8,
            background: 'rgba(0,0,0,0.6)',
            padding: '4px 8px',
            borderRadius: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12
          }}>
            {platformIcon(props.platform)}
            <span style={{ color: '#fff' }}>{props.platform}</span>
          </div>
        )} */}
        <div className="StartOffer">
            <IoPlayCircle />
            <p>start offer</p>
        </div>
      </div>
      <div className='cart_data'>
        <span>{getDisplayName(props.name)}</span>
        {Array.isArray(props.task) ? (
          <div className="tasks-list">
            {props.task.map((t, idx) => (
              <span className='task' key={idx}>{t}</span>
            ))}
          </div>
        ) : (
          <span className='task'>{props.task}</span>
        )}
        <div className="price">
            <h3>${props.price}</h3>
            <div className="rate">
                <span>4</span>
                <FaStar />
            </div>
        </div>
      </div>
    </div>
  )
}
