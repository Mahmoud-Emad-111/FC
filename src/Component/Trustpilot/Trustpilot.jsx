import React from 'react';
import './Trustpilot.css';
import { IoStarSharp } from "react-icons/io5";

export default function Trustpilot() {
  return (
    <div className="trustpilot-widget">
      <div className="trustpilot-header">
        <IoStarSharp />
        <span>Trustpilot</span>
      </div>
        <div className="trustpilot-stars">
          <IoStarSharp />
          <IoStarSharp />
          <IoStarSharp />
          <IoStarSharp />
          <IoStarSharp />
        </div>
   
    </div>
  );
}