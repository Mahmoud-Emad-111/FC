import React from 'react'
import NavBar from '../NavBar/NavBar'
import { Link } from 'react-router-dom'
import './Cashout.css';
import image1 from '../../Assets/cashout/1.png';
import image2 from '../../Assets/cashout/2.jpg';
import image3 from '../../Assets/cashout/3.jpg';
import Footer from '../Footer/Footer';
export default function Cashout() {
  return (
    <div className='Cashout'>
        <NavBar/>
        <div className="container">
            <div className="head">

            <h1>Cashout</h1>
            <p>Redeem your Freecash earnings directly to PayPal, Amazon, Bitcoin and more! Withdraw to your crypto wallet starting at just $0.50, and to Stake starting at $0.25!</p>
            <Link to="/Profile">My Withdrawals</Link>
            </div>

        </div>

        <div className="Payment-methods">
            <div className="container">
                <div className="MostPopular">
                    <h2>Most Popular</h2>
                    <div className="items">

                        <div className="item">
                            <h3>Stake</h3>
                            <img src={image1} alt="" />
                        </div>
                        <div className="item">
                            <h3>VISA</h3>
                            <img src={image2} alt="" />
                        </div>
                        <div className="item">
                            <h3>PayPal</h3>
                            <img src={image3} alt="" />
                        </div>



                    </div>
                </div>
        <p>The merchants represented are not sponsors of the rewards or otherwise affiliated with Tango Card, Inc. The logos and other identifying marks attached are trademarks of and owned by each represented company and/or its affiliates. Please visit each company’s website for additional terms and conditions.</p>
            </div>
        </div>
        <Footer/>

    </div>
  )
}
