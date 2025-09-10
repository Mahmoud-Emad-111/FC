import React from 'react'
import { FaLock, FaSquarePollHorizontal, FaStar } from 'react-icons/fa6'
import { TbDiamond, TbMoneybag } from 'react-icons/tb'
import './Surveys.css'
import OfferCart from '../OfferCart/OfferCart'
import { MdOutlineDiamond } from 'react-icons/md'
export default function Surveys() {
    const surveyItems=[
        {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
                {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
                {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
                {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
        {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
        {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
        {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
        {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
                
        {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
                {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
                {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
                {
            icon:<TbMoneybag  />,
            title:"Mobile Ga...",
            time:"3 mins",
            price:"$25.50",
            rate:"4.6",
        },
        
    ]

  return (
    <div className='Surveys'>
        <div className="container">
            <div className="headIcon">
                <FaSquarePollHorizontal />
                <h2>Featured Surveys</h2>
            </div>
        </div>
        <div className="SurveysContent container">
                <div className="publicItem">

                <OfferCart icon={<MdOutlineDiamond  />}  name='Premium...' task='2 mins' price='$ 0.10' rate='5'  />
                </div>

            <div className="PrivateItems">
                <div className='text-lock'>
                    <h3>
                        <FaLock />
                        20 Surveys are locked
                    </h3>
                    <p>complete your 1 available Surveys, to unlock all Surveys</p>
                </div>
                <div className="items">
                    {
                        surveyItems.map( (item, index) => (
                            <OfferCart key={index} icon={item.icon} name={item.title} task={item.time} price={item.price} rate={item.rate} />
                        ))

                    }
                </div>
            </div>
        </div>
    </div>
  )
}
