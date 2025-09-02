import React from 'react';
import './Loading.css';
import logo from '../../Assets/image.png';

const Loading = () => {
  return (
    <div className="loading-overlay">
      <div className="loading-container">
        <img src={logo} alt="Loading..." className="loading-logo" />
        {/* <p className="loading-text">Loading...</p> */}
      </div>
    </div>
  );
};

export default Loading;