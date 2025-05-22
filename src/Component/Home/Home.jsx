import React from 'react'
import NavBar from '../NavBar/NavBar'
import Hero from '../Hero/Hero'
import offer1 from '../../Assets/offers/offer1.png';
import offer2 from '../../Assets/offers/offer2.png';
import offer3 from '../../Assets/offers/offer3.png';
import OfferCart from '../OfferCart/OfferCart';
import SignUpHero from '../SingnUpHero/SingnUpHero';
import './Home.css';
import Banner from '../Banner/Banner';
import About from '../About/About';
import BestCart from '../BestCart/BestCart';
import AboutBanner from '../AboutBanner/AboutBanner';
import Slider from '../Slider/Slider';
import Live from '../Live/Live';
import Footer from '../Footer/Footer';
export default function Home() {
      const items = [
            {
                image: offer1,
                title: "Mobile Game Testing",
                task: "Play new games",
                price: "$25.50",
                rate: "4.8"
            },
            {
                image: offer2,
                title: "Survey Completion",
                task: "Answer questions",
                price: "$15.75",
                rate: "4.5"
            },
            {
                image: offer3,
                title: "App Review",
                task: "Test applications",
                price: "$32.20",
                rate: "4.9"
            }
        ];
  return (
    <div className='Home'>
        <NavBar/>
        <div className="container">
            <Hero/>
              <div className='home_content'>
                   <div className="items">
                     {
                        items.map( (item, index) => (
                            <div key={index} className={index===1 ? 'offerScale' :'home_content_item' }>
                                <OfferCart image={item.image} name={item.title}  task={item.task} price={item.price} rate={item.rate}/>
                            </div>
                        ))
                    }
                   </div>
                    <div className='home_content_signup'>
                        <SignUpHero/>
                    </div>
                </div>
                <br />
                <br />
                <br />
                <Banner/>
                <br />
                <br />
                <br />
                <About/>
                <br />
                <br />
                <BestCart/>
                <br />
                <br />
                <br />
                <AboutBanner/>
                <br />
                <br />

        </div>
                <Slider/>
                <br />
                <br />
                <div className="container">
                <Live/>
                <br />
                <br />

                </div>
                <Footer/>
    </div>
  )
}
