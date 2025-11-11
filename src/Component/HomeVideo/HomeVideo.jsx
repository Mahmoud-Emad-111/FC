import React, { useState, useEffect, useRef } from 'react';
import './HomeVideo.css';
import video from '../../Assets/video.mp4';
import Trustpilot from '../Trustpilot/Trustpilot';
export default function HomeVideo() {

  return (
    <div className="home-video container">
        <h2 className='head_text'>Join the community</h2>
        <p>When you sign up for Dumbucks, you join a community of millions of people who choose to make money online. This amazing community can help you to complete the offers fast and earn more money.</p>
        <p>In this video, one of our community members shares how to get started on Dumbucks now.</p> 
        <div className="video">
            <video src={video} controls className="hv-video" />
        </div>
        <Trustpilot/>

    </div>
  );
}
