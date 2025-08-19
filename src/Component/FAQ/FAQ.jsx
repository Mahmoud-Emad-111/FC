import React, { useState } from 'react';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import SEOHead from '../../components/SEO/SEOHead';
import { seoConfig, structuredDataTemplates } from '../../components/SEO/seoConfig';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import './FAQ.css';

const FAQ = () => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqData = [
    {
      question: "How do I start earning money on DumBucks?",
      answer: "Getting started is easy! Simply create a free account, verify your email, and browse our earn page for available offers. Complete surveys, play games, test apps, and get paid instantly."
    },
    {
      question: "How much money can I earn?",
      answer: "Earnings vary based on the offers you complete. Most users earn $10-50 per day, with some power users earning $100+ daily. The more active you are, the more you can earn!"
    },
    {
      question: "When and how do I get paid?",
      answer: "You can cash out instantly once you reach the minimum threshold of $1. We offer multiple payment methods including PayPal, gift cards, and cryptocurrency."
    },
    {
      question: "Is DumBucks really free to join?",
      answer: "Yes! DumBucks is completely free to join and use. We never charge any fees or require any upfront payments. You only earn money, never spend it."
    },
    {
      question: "How do I know if an offer is legitimate?",
      answer: "All offers on DumBucks are vetted by our team. We only work with reputable partners and advertisers. Each offer includes clear instructions and payout information."
    },
    {
      question: "What if I don't receive credit for a completed offer?",
      answer: "If you don't receive credit within 24 hours, contact our support team with proof of completion. We'll investigate and credit your account if the offer was completed correctly."
    },
    {
      question: "Can I use DumBucks on mobile devices?",
      answer: "Yes! DumBucks works perfectly on all devices including smartphones, tablets, and computers. Our mobile-optimized site makes earning on-the-go easy."
    },
    {
      question: "Are there any age restrictions?",
      answer: "You must be at least 13 years old to join DumBucks. Users under 18 may need parental consent depending on their location."
    },
    {
      question: "How do referrals work?",
      answer: "Invite friends using your unique referral link and earn 5% of their lifetime earnings! There's no limit to how many people you can refer or how much you can earn."
    },
    {
      question: "Is my personal information safe?",
      answer: "Absolutely! We use industry-standard encryption and never sell your personal information. Your privacy and security are our top priorities."
    }
  ];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "FAQ", url: "/faq" }
  ];

  const structuredData = [
    structuredDataTemplates.website,
    structuredDataTemplates.breadcrumbList(breadcrumbs),
    structuredDataTemplates.faqPage(faqData)
  ];

  return (
    <div className="FAQ">
      <SEOHead 
        {...seoConfig.faq}
        structuredData={structuredData}
      />
      
      <NavBar />
      
      <div className="container">
        <div className="faq-header">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about earning money on DumBucks</p>
        </div>

        <div className="faq-content">
          {faqData.map((item, index) => (
            <div key={index} className={`faq-item ${openItems[index] ? 'open' : ''}`}>
              <button 
                className="faq-question"
                onClick={() => toggleItem(index)}
                aria-expanded={openItems[index]}
              >
                <span>{item.question}</span>
                {openItems[index] ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              
              {openItems[index] && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <h2>Still have questions?</h2>
          <p>Can't find what you're looking for? Our support team is here to help!</p>
          <button className="contact-support-btn">Contact Support</button>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default FAQ;
