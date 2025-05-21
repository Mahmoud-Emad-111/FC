import React from 'react'
import { FaMoneyBillTransfer, FaRegUser } from 'react-icons/fa6'
import { TbCashRegister } from 'react-icons/tb'
import { TfiKey } from 'react-icons/tfi'
import { Link } from 'react-router-dom'
import './NavBar.css';
import { SlKey } from 'react-icons/sl'
export default function NavBar() {
  return (
    <div className="navbar">
        <div className='logo'>
           <h1><span>Free</span>Cash</h1>
        <Link to='/'><FaMoneyBillTransfer /> earn</Link>
        <Link to='/'><TbCashRegister />cashout</Link>
        </div>
        <div className='btn_auth'>
        <button><FaRegUser /> sign in</button>
        <button><SlKey /> sign up </button>
        </div>
    </div>
  )
}
