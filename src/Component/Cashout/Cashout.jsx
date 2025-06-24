import React, { useState } from 'react'
import NavBar from '../NavBar/NavBar'
import { Link } from 'react-router-dom'
import './Cashout.css';
import image1 from '../../Assets/cashout/1.png';
import image2 from '../../Assets/cashout/2.jpg';
import image3 from '../../Assets/cashout/3.jpg';
import Footer from '../Footer/Footer';
import { FaTimes } from 'react-icons/fa';

export default function Cashout() {
  const [selectedPayment, setSelectedPayment] = useState(null);

  const paymentMethods = [
    { 
      id: 1, 
      name: 'Stake', 
      image: image1, 
      minAmount: '$0.25', 
      description: 'Withdraw directly to your Stake account',
      requiresAccount: true,
      accountLabel: 'Stake Username'
    },
    { 
      id: 2, 
      name: 'VISA', 
      image: image2, 
      minAmount: '$5.00', 
      description: 'Get a virtual VISA gift card',
      requiresAccount: false
    },
    { 
      id: 3, 
      name: 'PayPal', 
      image: image3, 
      minAmount: '$5.00', 
      description: 'Withdraw cash directly to your PayPal account',
      requiresAccount: true,
      accountLabel: 'PayPal Email'
    },
  ];

  const openPaymentModal = (payment) => {
    setSelectedPayment(payment);
  };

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
                        {paymentMethods.map((payment) => (
                            <div 
                                key={payment.id} 
                                className="item" 
                                onClick={() => openPaymentModal(payment)}
                            >
                                <h3>{payment.name}</h3>
                                <img src={payment.image} alt={payment.name} />
                            </div>
                        ))}
                    </div>
                </div>
                <p>The merchants represented are not sponsors of the rewards or otherwise affiliated with Tango Card, Inc. The logos and other identifying marks attached are trademarks of and owned by each represented company and/or its affiliates. Please visit each company's website for additional terms and conditions.</p>
            </div>
        </div>

        {/* Payment Modal */}
        {selectedPayment && (
            <div className="payment-modal-overlay">
                <div className="payment-modal">
                    <div className="payment-modal-header">
                        <h2>{selectedPayment.name}</h2>
                        <button 
                            className="close-modal-btn" 
                            onClick={() => setSelectedPayment(null)}
                        >
                            <FaTimes />
                        </button>
                    </div>
                    <div className="payment-modal-content">
                        <div className="payment-image">
                            <img src={selectedPayment.image} alt={selectedPayment.name} />
                        </div>
                        <div className="payment-details">
                            <p className="min-amount">Minimum: {selectedPayment.minAmount}</p>
                            <p className="description">{selectedPayment.description}</p>
                        </div>
                        <div className="payment-form">
                            {selectedPayment.requiresAccount && (
                                <div className="form-group">
                                    <label>{selectedPayment.accountLabel}</label>
                                    <input 
                                        type="text" 
                                        placeholder={`Enter your ${selectedPayment.accountLabel}`} 
                                    />
                                </div>
                            )}
                            <div className="form-group">
                                <label>Amount ($)</label>
                                <input 
                                    type="number" 
                                    min={selectedPayment.minAmount.replace('$', '')} 
                                    step="0.01" 
                                    placeholder="Enter amount" 
                                />
                            </div>
                            <button className="cashout-btn">Cashout Now</button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        <Footer/>
    </div>
  )
}
