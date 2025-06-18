import React from 'react'
import { FaStar } from 'react-icons/fa6'
import './OfferCart.css';
import { IoPlayCircle } from 'react-icons/io5';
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

  return (
    <div className='cart'>
      <div className="image">
        {
          props.icon ? props.icon : <img src={props.image} alt="" />
        }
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
            <h3>{props.price}</h3>
            <div className="rate">
                <span>4</span>
                <FaStar />
            </div>
        </div>
      </div>
    </div>
  )
}
