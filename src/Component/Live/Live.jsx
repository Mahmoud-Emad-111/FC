import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { FaPaypal, FaCreditCard, FaApplePay, FaBitcoin, FaAmazon, FaSkype } from 'react-icons/fa'
import { SiCashapp } from 'react-icons/si'
import './Live.css'

// Constants
const DEMO_MODE = true;
const MIN_INTERVAL = DEMO_MODE ? 3000 : 30000; // 3s or 30s
const MAX_INTERVAL = DEMO_MODE ? 10000 : 120000; // 10s or 2min
const ANIMATION_DURATION = 1000; // 1s

// Helper function to update time ago text
const updateTimeAgo = (timeAgo) => {
  if (timeAgo === "Just now") return "1 minute ago";
  
  const match = timeAgo.match(/(\d+)\s+(\w+)/);
  if (!match) return timeAgo;
  
  let [_, number, unit] = match;
  number = parseInt(number);
  
  if (unit === "minute" || unit === "minutes") {
    number += 1;
    return `${number} ${number === 1 ? 'minute' : 'minutes'} ago`;
  } else if (unit === "hour" || unit === "hours") {
    return `${number} ${number === 1 ? 'hour' : 'hours'} ago`;
  }
  
  return timeAgo;
};

// Helper function to format currency
const formatCurrency = (amount) => {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

// Custom hook for periodic updates
function usePeriodicUpdates(initialData, initialAmount) {
  const [data, setData] = useState(initialData);
  const [amount, setAmount] = useState(initialAmount);
  const [animateNewItem, setAnimateNewItem] = useState(false);
  const [animateAmount, setAnimateAmount] = useState(false);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const intervalIdRef = useRef(null);
  
  // Sample user data pool for new entries - memoized to prevent recreation
  const userPool = useMemo(() => [
    {
      username: "Olivia_Davis",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      country: "DE",
      countryFlag: "🇩🇪",
      amount: "$17.45",
      paymentMethod: "PayPal",
      paymentIcon: <FaPaypal />,
    },
    {
      username: "William_Lee",
      avatar: "https://randomuser.me/api/portraits/men/41.jpg",
      country: "FR",
      countryFlag: "🇫🇷",
      amount: "$19.99",
      paymentMethod: "Amazon",
      paymentIcon: <FaAmazon />,
    },
    {
      username: "Ava_Martinez",
      avatar: "https://randomuser.me/api/portraits/women/37.jpg",
      country: "IT",
      countryFlag: "🇮🇹",
      amount: "$12.30",
      paymentMethod: "Cash App",
      paymentIcon: <SiCashapp />,
    },
    {
      username: "Noah_Taylor",
      avatar: "https://randomuser.me/api/portraits/men/17.jpg",
      country: "NL",
      countryFlag: "🇳🇱",
      amount: "$8.75",
      paymentMethod: "Skrill",
      paymentIcon: <FaSkype />,
    },
    {
      username: "Isabella_White",
      avatar: "https://randomuser.me/api/portraits/women/22.jpg",
      country: "SE",
      countryFlag: "🇸🇪",
      amount: "$15.60",
      paymentMethod: "PayPal",
      paymentIcon: <FaPaypal />,
    },
    {
      username: "Ahmed_Hassan",
      avatar: "https://randomuser.me/api/portraits/men/55.jpg",
      country: "EG",
      countryFlag: "🇪🇬",
      amount: "$11.20",
      paymentMethod: "Bitcoin",
      paymentIcon: <FaBitcoin />,
    },
    {
      username: "Sophia_Chen",
      avatar: "https://randomuser.me/api/portraits/women/79.jpg",
      country: "CN",
      countryFlag: "🇨🇳",
      amount: "$17.85",
      paymentMethod: "PayPal",
      paymentIcon: <FaPaypal />,
    },
    {
      username: "Liam_Kumar",
      avatar: "https://randomuser.me/api/portraits/men/63.jpg",
      country: "IN",
      countryFlag: "🇮🇳",
      amount: "$12.50",
      paymentMethod: "Amazon",
      paymentIcon: <FaAmazon />,
    },

   {
      id: 1,
      username: "Alex_Smith",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      country: "US",
      countryFlag: "🇺🇸",
      amount: "$15.00",
      paymentMethod: "PayPal",
      paymentIcon: <FaPaypal />,
      timeAgo: "2 minutes ago"
    },
    {
      id: 2,
      username: "Emma_Johnson",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      country: "UK",
      countryFlag: "🇬🇧",
      amount: "$20.00",
      paymentMethod: "Amazon",
      paymentIcon: <FaAmazon />,
      timeAgo: "5 minutes ago"
    },
    {
      id: 3,
      username: "Michael_Brown",
      avatar: "https://randomuser.me/api/portraits/men/22.jpg",
      country: "CA",
      countryFlag: "🇨🇦",
      amount: "$15.50",
      paymentMethod: "Skrill",
      paymentIcon: <FaSkype />,
      timeAgo: "12 minutes ago"
    },

    
  ], []);

  // Update function - memoized with useCallback to prevent recreation on each render
  const updateData = useCallback(() => {
    // Generate a random amount change (between $500 and $2000)
    const amountChange = Math.random() * 1500 + 500;
    
    // Parse current amount and add the change
    const currentAmount = parseFloat(amount.replace(/[^0-9.-]+/g, ""));
    const newAmount = formatCurrency(currentAmount + amountChange);
    
    // Get a random user from the pool
    const randomIndex = Math.floor(Math.random() * userPool.length);
    const newUser = {
      ...userPool[randomIndex],
      id: Date.now(), // Ensure unique ID
      timeAgo: "Just now"
    };
    
    // Update existing users' time
    const updatedData = data.map(user => ({
      ...user,
      timeAgo: updateTimeAgo(user.timeAgo)
    }));
    
    // Add new user at the beginning and remove the last one
    const newData = [newUser, ...updatedData.slice(0, -1)];
    
    // Trigger animations
    setAnimateNewItem(true);
    setAnimateAmount(true);
    
    // Update state
    setData(newData);
    setAmount(newAmount);
    setTotalTransactions(prev => prev + 1);
    
    // Reset animations after they complete
    const animationTimeout = setTimeout(() => {
      setAnimateNewItem(false);
      setAnimateAmount(false);
    }, ANIMATION_DURATION);
    
    return () => clearTimeout(animationTimeout);
  }, [data, amount, userPool]);

  // Schedule next update
  const scheduleNextUpdate = useCallback(() => {
    // Random interval between MIN_INTERVAL and MAX_INTERVAL
    const nextInterval = Math.floor(Math.random() * (MAX_INTERVAL - MIN_INTERVAL + 1) + MIN_INTERVAL);
    
    intervalIdRef.current = setTimeout(() => {
      updateData();
      scheduleNextUpdate();
    }, nextInterval);
  }, [updateData]);

  // Set up the interval
  useEffect(() => {
    // Start the scheduling
    scheduleNextUpdate();
    
    // Clean up
    return () => {
      if (intervalIdRef.current) {
        clearTimeout(intervalIdRef.current);
      }
    };
  }, [scheduleNextUpdate]);
  
  return { data, amount, animateNewItem, animateAmount, totalTransactions };
}

// CashoutItem component for better code organization
const CashoutItem = React.memo(({ cashout, isNew }) => {
  return (
    <div className={`cashout-item ${isNew ? 'new-item' : ''}`}>
      <div className="user-info">
        <div className="user-avatar">
          <img src={cashout.avatar} alt={cashout.username} loading="lazy" />
        </div>
        <div className="user-details">
          <div className="username">{cashout.username}</div>
          <div className="country">
            <span className="country-flag">{cashout.countryFlag}</span>
            {cashout.country}
          </div>
        </div>
      </div>
      
      <div className="cashout-details">
        <div className="time-ago">{cashout.timeAgo}</div>
        <div className="amount-container">
          <div className="amount">{cashout.amount}</div>
          <div className="payment-method">
            {cashout.paymentIcon}
          </div>
        </div>
      </div>
    </div>
  );
});

// PaymentIcon component
const PaymentIcon = React.memo(({ Icon, className }) => (
  <div className={`payment-icon ${className}`}>
    <Icon />
  </div>
));

export default function Live() {
  // Initial data for live cashouts
  const initialCashouts = useMemo(() => [
    {
      id: 1,
      username: "Alex_Smith",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      country: "US",
      countryFlag: "🇺🇸",
      amount: "$25.00",
      paymentMethod: "PayPal",
      paymentIcon: <FaPaypal />,
      timeAgo: "2 minutes ago"
    },
    {
      id: 2,
      username: "Emma_Johnson",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      country: "UK",
      countryFlag: "🇬🇧",
      amount: "$10.00",
      paymentMethod: "Amazon",
      paymentIcon: <FaAmazon />,
      timeAgo: "5 minutes ago"
    },
    {
      id: 3,
      username: "Michael_Brown",
      avatar: "https://randomuser.me/api/portraits/men/22.jpg",
      country: "CA",
      countryFlag: "🇨🇦",
      amount: "$15.50",
      paymentMethod: "Skrill",
      paymentIcon: <FaSkype />,
      timeAgo: "12 minutes ago"
    },
    {
      id: 4,
      username: "Sophia_Garcia",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      country: "ES",
      countryFlag: "🇪🇸",
      amount: "$22.75",
      paymentMethod: "Cash App",
      paymentIcon: <SiCashapp />,
      timeAgo: "18 minutes ago"
    },
    {
      id: 5,
      username: "James_Wilson",
      avatar: "https://randomuser.me/api/portraits/men/52.jpg",
      country: "AU",
      countryFlag: "🇦🇺",
      amount: "$25.20",
      paymentMethod: "PayPal",
      paymentIcon: <FaPaypal />,
      timeAgo: "25 minutes ago"
    }
  ], []);

  // Use our custom hook for periodic updates
  const { 
    data: liveCashouts, 
    amount, 
    animateNewItem, 
    animateAmount,
    totalTransactions 
  } = usePeriodicUpdates(initialCashouts, "$255,173.30");

  return (
    <div className="live-dashboard">
      <div className="container">
        <h2 className="dashboard-title head_text">Live Cashout Dashboard</h2>
        
        <div className="dashboard-content">
          {/* Left Section - Monthly Cashout Summary */}
          <div className="monthly-cashout-card cart_dark">
            <div className="card-background">
              <div className="floating-coin coin-1"></div>
              <div className="floating-coin coin-2"></div>
              <div className="floating-coin coin-3"></div>
            </div>
            
            <div className="card-content">
              <h3 className="card-title">This month users cashed out</h3>
              <div className={`card-amount ${animateAmount ? 'animate-update' : ''}`}>
                {amount}
              </div>
              <div className="card-subtitle">Through multiple payment methods</div>
              
              <div className="payment-methods">
                <PaymentIcon Icon={FaPaypal} className="paypal" />
                <PaymentIcon Icon={FaCreditCard} className="visa" />
                <PaymentIcon Icon={FaApplePay} className="apple-pay" />
                <PaymentIcon Icon={FaBitcoin} className="bitcoin" />
              </div>
              
              <div className="transaction-counter">
                <span className="counter-label">Total transactions:</span>
                <span className="counter-value">{totalTransactions}</span>
              </div>
            </div>
          </div>
          
          {/* Right Section - Live Cashouts */}
          <div className="live-cashouts-card cart_dark">
            <div className="card-header">
              <h3 className="card-title">
                <span className="live-indicator"></span>
                Live Cashouts
              </h3>
              <div className="view-all-link">View All</div>
            </div>
            
            <div className="cashouts-list">
              {liveCashouts.map((cashout, index) => (
                <CashoutItem 
                  key={cashout.id}
                  cashout={cashout}
                  isNew={index === 0 && animateNewItem}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
