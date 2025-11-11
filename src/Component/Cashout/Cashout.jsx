import React, { useState, useEffect } from 'react'
import NavBar from '../NavBar/NavBar'
import { Link } from 'react-router-dom'
import './Cashout.css';
import image1 from '../../Assets/cashout/1.png';
import image2 from '../../Assets/cashout/2.jpg';
import image3 from '../../Assets/cashout/3.jpg';
import letcoin from '../../Assets/cashout/letcoin.png';
import payeer from '../../Assets/cashout/payeer.png';
import Footer from '../Footer/Footer';
import { FaTimes, FaCheckCircle } from 'react-icons/fa';
import https from '../https';
import { setGlobalModalHandler } from '../https';
import AlertModal from '../Modal/AlertModal';

export default function Cashout() {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [cashoutStats, setCashoutStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accountValue, setAccountValue] = useState('');
  const [amountValue, setAmountValue] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  const [animateProgress, setAnimateProgress] = useState(false);

  // Modal state
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: '',
    title: '',
    message: '',
    onClose: null
  });

  // Setup modal handler
  useEffect(() => {
    console.log('🚀 Cashout.jsx - Setting up modal handlers...');
    
    const showModal = (modalData) => {
      console.log('🎯 Cashout showModal called with:', modalData);
      setModalState({
        isOpen: true,
        ...modalData
      });
    };

    setGlobalModalHandler(showModal);
    window.showAlertModal = showModal;

    return () => {
      setGlobalModalHandler(null);
      window.showAlertModal = null;
    };
  }, []);

  const closeModal = () => {
    if (modalState.onClose) {
      modalState.onClose();
    }
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  // جلب إحصائيات الـ cashout
  useEffect(() => {
    const fetchCashoutStats = async () => {
      try {
        setLoading(true);
        const response = await https.get('/Cashout/stats');
        console.log('Cashout stats response:', response?.data);
        if (response.data) {
          // if API nests data under `data`, accept both shapes
          const payload = response.data.data || response.data;
          setCashoutStats(payload);
        }
      } catch (error) {
        console.error('Error fetching cashout stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCashoutStats();
  }, []);

  // trigger progress bar animation after stats load
  useEffect(() => {
    if (cashoutStats) {
      // small delay to allow DOM paint then animate
      const t = setTimeout(() => setAnimateProgress(true), 120);
      return () => clearTimeout(t);
    } else {
      setAnimateProgress(false);
    }
  }, [cashoutStats]);

  const paymentMethods = [
    { 
      id: 1, 
      name: 'stake', 
      image: image1, 
      minAmount: '$0.25', 
      description: 'Withdraw directly to your Stake account',
      requiresAccount: true,
      accountLabel: 'Stake Username'
    },
    { 
      id: 2, 
      name: 'visa', 
      image: image2, 
      minAmount: '$0.25', 
      description: 'Get a virtual VISA gift card',
      requiresAccount: true, // تغيير من false إلى true
      accountLabel: 'Email Address' // إضافة accountLabel
    },
    { 
      id: 3, 
      name: 'paypal', 
      image: image3, 
      minAmount: '$0.25', 
      description: 'Withdraw cash directly to your PayPal account',
      requiresAccount: true,
      accountLabel: 'PayPal Email'
    },
   { 
      id: 4, 
      name: 'letcoin', 
      image: letcoin, 
      minAmount: '$0.25', 
      description: 'Withdraw cash directly to your Letcoin account',
      requiresAccount: true,
      accountLabel: 'Letcoin Wallet Address'
    },
    { 
      id: 5, 
      name: 'payeer', 
      image: payeer, 
      minAmount: '$0.25', 
      description: 'Withdraw cash directly to your Payeer account',
      requiresAccount: true,
      accountLabel: 'Payeer Account ID'
    },
    
    
  ];

  const openPaymentModal = (payment) => {
    setSelectedPayment(payment);
    setAccountValue('');
    setAmountValue('');
    setError('');
    setSuccess(null);
  };

  const handleAccountChange = (e) => {
    setAccountValue(e.target.value);
  };

  const handleAmountChange = (e) => {
    setAmountValue(e.target.value);
  };

  const handleCashout = async () => {
    // التحقق من صحة البيانات
    if (selectedPayment.requiresAccount && !accountValue.trim()) {
      setError(`Please enter your ${selectedPayment.accountLabel}`);
      return;
    }

    if (!amountValue || parseFloat(amountValue) < parseFloat(selectedPayment.minAmount.replace('$', ''))) {
      setError(`Minimum amount is ${selectedPayment.minAmount}`);
      return;
    }

    try {
      // إرسال طلب الـ cashout
      const response = await https.post('/Cashout/Store', {
        wallet: selectedPayment.name,
        amount: parseFloat(amountValue),
        account: accountValue || null
      });

      if (response.data && response.data.status === "success") {
        // تخزين بيانات النجاح
        setSuccess({
          message: response.data.message,
          newBalance: response.data.data.new_balance,
          cashout: response.data.data.cashout
        });
        setError('');
        
        // بعد 3 ثواني، أغلق النافذة المنبثقة
        setTimeout(() => {
          setSelectedPayment(null);
          setSuccess(null);
        }, 3000);
      } else {
        // معالجة رسائل الخطأ المختلفة
        if (response.data.status === "error" && response.data.message) {
          setError(response.data.message);
        } else {
          setError('An error occurred. Please try again.');
        }
      }
    } catch (error) {
      console.error('Error processing cashout:', error);
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className='Cashout'>
        <NavBar/>
        <div className="container">
            <div className="head">
            <h1>Cashout</h1>
            <p>Redeem your Dumbucks earnings directly to PayPal, Amazon, Bitcoin and more! Withdraw to your crypto wallet starting at just $0.50, and to Stake starting at $0.25!</p>
            <Link to="/Profile">My Withdrawals</Link>
            </div>
            
         
        </div>

        <div className="Payment-methods cart_dark">
            <div className="container">
                <div className="MostPopular">
                    <h2>Most Popular</h2>
                    <div className="items">
                        {paymentMethods.map((payment, index) => {
                            const currentBalance = parseFloat(cashoutStats?.current_balance || 0) || 0;
                            const minVal = parseFloat(String(payment.minAmount || '').replace('$', '')) || 0;
                            const percent = minVal <= 0 ? 100 : Math.min(100, Math.round((currentBalance / minVal) * 100));
                            const displayBalance = currentBalance.toFixed(2);
                            const delayMs = index * 80; // stagger animation
                            return (
                                <div 
                                    key={payment.id} 
                                    className="item" 
                                    onClick={() => openPaymentModal(payment)}
                                >
                                    <h3>{payment.name}</h3>
                                    <img src={payment.image} alt={payment.name} />
                                    {/* progress row: shows current balance and min amount + progress bar */}
                                    <div className="payment-progress-row">
                                        <div className="progress-labels">
                                          <span className="balance-left">${displayBalance}</span>
                                          <span className="min-right">min {payment.minAmount}</span>
                                        </div>
                                        <div className="progress-bar" aria-hidden>
                                          <div
                                            className="progress-fill"
                                            style={{
                                              width: animateProgress ? `${percent}%` : '0%',
                                              transitionDelay: `${delayMs}ms`
                                            }}
                                          />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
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
                        {success ? (
                            <div className="success-message">
                                <FaCheckCircle className="success-icon" />
                                <h3>{success.message}</h3>
                                <p>Your new balance: ${success.newBalance}</p>
                                <p>Status: {success.cashout.status}</p>
                            </div>
                        ) : (
                            <>
                                <div className="payment-image">
                                    <img src={selectedPayment.image} alt={selectedPayment.name} />
                                </div>
                                <div className="payment-details">
                                    <p className="min-amount">Minimum: {selectedPayment.minAmount}</p>
                                    <p className="description">{selectedPayment.description}</p>
                                </div>
                                {error && <p className="error-message">{error}</p>}
                                <div className="payment-form">
                                    {selectedPayment.requiresAccount && (
                                        <div className="form-group">
                                            <label>{selectedPayment.accountLabel}</label>
                                            <input 
                                                type="text" 
                                                placeholder={`Enter your ${selectedPayment.accountLabel}`} 
                                                value={accountValue}
                                                onChange={handleAccountChange}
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
                                            value={amountValue}
                                            onChange={handleAmountChange}
                                        />
                                    </div>
                                    <button 
                                        className="cashout-btn"
                                        onClick={handleCashout}
                                    >
                                        Cashout Now
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        )}

        <Footer/>
        
        {/* Modal */}
        {modalState.isOpen && (
          <AlertModal
            isOpen={modalState.isOpen}
            type={modalState.type}
            title={modalState.title}
            message={modalState.message}
            onClose={closeModal}
          />
        )}
    </div>
  )
}
