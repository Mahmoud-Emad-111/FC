import React from 'react'
import { FaStar } from 'react-icons/fa6'
import './OfferCart.css';
import { IoPlayCircle } from 'react-icons/io5';
export default function OfferCart(props) {
  return (
    <div className='cart'>
      <div className="image">

        <img src={props.image} alt="" />
        <div className="StartOffer">
            <IoPlayCircle />

            <p>start offer</p>
        </div>
      </div>
        <div className='cart_data'>
        <span>{props.name}</span>
        <span className='task'>{props.task}</span>
        <div className="price">
            <h3>{props.rate}</h3>
            <div className="rate">
                <FaStar />
                <span>{props.price}</span>
            </div>
        </div>
        </div>
    </div>
  )
}
