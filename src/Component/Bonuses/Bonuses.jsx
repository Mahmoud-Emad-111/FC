import React, { useState } from 'react';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';
import './Bonuses.css';
import bonusImage from '../../Assets/rewards.png';
import { FiFile } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';
export default function Bonuses() {
  const location = useLocation();

  return (
    <div className="bonuses-page">
      <NavBar />
     
      <div className="container">
        {/* Mobile tabs links */}
     

        <div className="head_text">
          <FiFile />
        <h1>Quests</h1>
           

        </div>
        <div className="image">
          <h3>Quests just
for you!</h3>
          <img src={bonusImage} alt="" />
        </div>
      </div>
      {/* <Footer /> */}
    </div>    
    
  );
}