import React, { useState } from 'react';
import './AskedHome.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faTimes } from '@fortawesome/free-solid-svg-icons';

const AskedHome = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: 'How much can you make on DumBucks?',
      answer: 'While there is technically no upper-limit to the amount of money you can make on DumBucks, the most we normally see our top-earners make each month is around $5-6k. You can see how much our top earners are making each month by checking out the leaderboard. The first user to make $5k each month earns a $500 bonus.',
    },
    {
      question: 'What is the minimum amount you can withdraw?',
      answer: 'For your first withdrawal, you need to reach a minimum threshold, which ranges from $5 to $20 depending on your region. .',
    },
    {
      question: 'How is DumBucks able to pay users?',
      answer: 'DumBucks is able to pay users through a variety of partnerships and advertising revenue. We work with top brands to bring you exclusive offers and surveys that you can complete to earn rewards.',
    },
    {
      question: 'How quickly will you get paid after making a withdrawal?',
      answer: 'Withdrawals are typically processed within 24-48 hours. However, the exact time it takes for you to receive your payment may vary depending on the withdrawal method you choose.',
    },
    {
      question: 'Does DumBucks have an age restriction?',
      answer: 'Yes, DumBucks requires all users to be at least 13 years of age. Users between the ages of 13 and 18 must have parental consent to use the platform.',
    },
  ];

  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="asked-home">
      <h2 className='head_text'>Frequently Asked Questions</h2>
      {faqData.map((item, index) => (
        <div className="faq-item-home " key={index}>
          <div className="question-row cart_dark" onClick={() => toggleAnswer(index)}>
            <div className="question">{item.question}</div>
            <div className="toggle-icon">
              <FontAwesomeIcon icon={activeIndex === index ? faTimes : faPlus} />
            </div>
          </div>
          {activeIndex === index && <div className="answer">{item.answer}</div>}
        </div>
      ))}
    </div>
  );
};

export default AskedHome;