import React from 'react'
import { FaStar } from 'react-icons/fa6'
import './OfferCart.css';
import { IoPlayCircle } from 'react-icons/io5';
export default function OfferCart(props) {
  if (props.icon) {
    console.log(true);
    
  }else{
    console.log(false);

  }
  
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
        <span>{props.name}</span>
        <span className='task'>{props.task}</span>
        <div className="price">
            <h3>{props.price}</h3>
            <div className="rate">
                <span>{props.rate}</span>
                <FaStar />
            </div>
        </div>
        </div>
    </div>
  )
}
