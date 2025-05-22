import React from 'react'
import { MdFullscreen } from 'react-icons/md'
import image from '../../Assets/About/About.png';
import image2 from '../../Assets/About/About2.png';
import image3 from '../../Assets/About/About3.png';
import './About.css';
import { GrCompliance } from 'react-icons/gr';
import { LuCircleDollarSign } from 'react-icons/lu';

export default function About() {
  // بيانات الخطوات
  const steps = [
    {
      icon: <MdFullscreen />,
      title: "1. Choose an offer",
      description: "Take your pick from the tasks on the earn page. We list the best offers from companies who want to advertise their apps, surveys, and products.",
      image: image
    },
    {
      icon: <GrCompliance />,
      title: "2. Complete the offer",
      description: "Most offers are very simple and have already earned money for thousands of people. Most offers take around 5-10 minutes to complete.",
      image: image2
    },
    {
      icon: <LuCircleDollarSign />,
      title: "3. Get paid",
      description: "For each task you complete, you'll be rewarded with coins: 1000 coins = $1,00. Cashout the coins and get your hands on your free cash!",
      image: image3
    }
  ];

  return (
    <div className='About'>
      <div className="mainText">
        <div className="AboutText">
          <h1>Want to earn free cash within minutes?</h1>
          <h1>Here's how</h1>
          <button>Start earning now</button>
        </div>
      </div>

      <div className="AboutItmes">
        {steps.map((step, index) => (
          <div className="AboutImage" key={index}>
            <div className="icon">
              {step.icon}
              <h2>{step.title}</h2>
            </div>
            <p>{step.description}</p>
            <div className="image">
              <img src={step.image} alt={`Step ${index + 1}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}