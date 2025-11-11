import React, { useState, useEffect, useRef } from 'react';
import { MdFullscreen } from 'react-icons/md'
import image from '../../Assets/About/About.png';
import image2 from '../../Assets/About/About2.png';
import image3 from '../../Assets/About/About3.png';
import './About.css';
import { GrCompliance } from 'react-icons/gr';
import { LuCircleDollarSign } from 'react-icons/lu';
import Trustpilot from '../Trustpilot/Trustpilot';

export default function About() {
  const [isFixed, setIsFixed] = useState(false);
  const aboutTextRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // التأثير يعمل فقط على شاشة الكمبيوتر (أكبر من 992px)
      if (window.innerWidth <= 992) {
        setIsFixed(false);
        return;
      }

      if (aboutTextRef.current) {
        const aboutComponent = aboutTextRef.current.closest('.About');
        const componentRect = aboutComponent.getBoundingClientRect();
        const textRect = aboutTextRef.current.getBoundingClientRect();
        
        // عندما تصل بداية الـ component إلى أعلى الشاشة
        if (textRect.top <= 0) {
          // التأكد من أن النص لا يتعدى نهاية الـ component
          if (componentRect.bottom > 320) { // مساحة كافية للنص
            setIsFixed(true);
          } else {
            setIsFixed(false);
          }
        } else {
          setIsFixed(false);
        }
      }
    };

    // التحقق من حجم الشاشة عند تغيير الحجم
    const handleResize = () => {
      if (window.innerWidth <= 992) {
        setIsFixed(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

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
      description: "For each task you complete, you'll be rewarded with coins: 1000 coins = $1,00. Cashout the coins and get your hands on your DumBucks.",
      image: image3
    }
  ];

  return (
    <div className='About'>
      <div className="mainText" ref={aboutTextRef}>
        <div className={`AboutText ${isFixed ? 'fixed' : ''}`}>
          <h1>Want to earn DumBucks within minutes?</h1>
          <h1>Here's how</h1>
          <button>Start earning now</button>
      <Trustpilot /> 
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
