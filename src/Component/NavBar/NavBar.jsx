import React, { useState, useEffect } from 'react'
import { TbCashRegister, TbFileInvoice } from 'react-icons/tb'
import { Link } from 'react-router-dom'
import './NavBar.css';
import { SlKey } from 'react-icons/sl'
import { FaBars, FaMoneyBillTransfer, FaRegUser } from 'react-icons/fa6';
import { FaGift, FaTimes } from 'react-icons/fa';
import SignIn from '../SignIn/SignIn';
import SignUp from '../SignUp/SignUp';
import { IoGameController, IoNotificationsSharp } from 'react-icons/io5';
import { RxFileText } from 'react-icons/rx';
import { IoIosArrowDown, IoIosCloseCircleOutline, IoMdPersonAdd } from 'react-icons/io';
import { BiMoneyWithdraw } from 'react-icons/bi';

export default function NavBar() {
  // حالات للتحكم في القائمة والنوافذ المنبثقة
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [isLogin, setisLogin] = useState(false);
  // التعامل مع حدث التمرير
  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    const isLogin = localStorage.getItem('isLogin');
    setisLogin(isLogin);
    

  }, []);
  console.log(isLogin);
  
  // تبديل القائمة المتحركة
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // إغلاق القائمة عند النقر على رابط
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // تبديل نافذة تسجيل الدخول
  const toggleSignIn = () => {
    setShowSignIn(!showSignIn);
    if (menuOpen) {
      setMenuOpen(false);
    }
    if (showSignUp) {
      setShowSignUp(false);
    }
  };

  // تبديل نافذة التسجيل
  const toggleSignUp = () => {
    setShowSignUp(!showSignUp);
    if (menuOpen) {
      setMenuOpen(false);
    }
    if (showSignIn) {
      setShowSignIn(false);
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {
        isLogin ? (
        <div className="NavBar-mobile ">
          <div className="container">

             <div className="navbar-links ">

              <Link to="/Earn" >
                <FaMoneyBillTransfer /> <span>earn</span>
              </Link>
              
              
              <Link to="/Cashout" >
                <TbCashRegister /> <span>cashout</span>
              </Link>

            {
              isLogin ? (
                  <Link to="/" >
                    <IoGameController  /> <span>My offers</span>
                  </Link>


              ) : null
            }

          <Link to="/Profile" >
                      <FaGift /> <span>Rewards</span>
                    </Link>

             





            </div>
            
          </div>
        </div>    

        ):''
      }

        <div className="navbar-container">
          <div className="navbar-logo">
            <Link to='/'>
            <h1><span>Free</span>Cash</h1>
            
            </Link>
            <button className="menu-toggle" onClick={toggleMenu}>
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
          
          <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
            <div className="navbar-links">
            

              <Link to="/Earn" >
                <FaMoneyBillTransfer /> <span>earn</span>
              </Link>
              
              
              <Link to="/Cashout" >
                <TbCashRegister /> <span>cashout</span>
              </Link>

          
            {
              isLogin ? (
                  <Link to="/" >
                    <IoGameController  /> <span>My offers</span>
                  </Link>


              ) : null
            }

      

              {
                isLogin ? (
               
              
                  <div className="linkMenue">
                    <Link to="/Profile" >
                      <FaGift /> <span>Rewards</span><IoIosArrowDown />
                    </Link>
                    
                    <div className='linkMenue-content'>
                        <Link to="/Profile" >
                        <TbFileInvoice /> <span>Quests</span>
                      </Link>
                    
                    
                      <Link to="/Profile" >
                          <BiMoneyWithdraw /> <span>Bonuses</span>
                      </Link>
                        
                      <Link to="/Profile" >
                          <IoMdPersonAdd /> <span>Invite friends</span>
                      </Link>
                    
                    
                    </div>
                  </div>
                  
                  

                ) : null
              }





            </div>
            
            <div className="btn_auth">
              {isLogin ? (
                <div className="user-info-navbar">
                  <span className="wallet-balance">$125.75</span>
                  <div className="user-name">

                    <img
                      src="https://randomuser.me/api/portraits/men/32.jpg"
                      alt="profile"
                      className="profile-avatar"
                      />
                    <span className="profile-username">Alex_Smith</span>
                    
                  </div>
                  <span className="notification-bell">
                    <IoNotificationsSharp />
                  </span>
                </div>
              ) : (
                <>
                  <button className="signin-btn" onClick={toggleSignIn}>
                    <FaRegUser /> <span>sign in</span>
                  </button>
                  <button className="signup-btn" onClick={toggleSignUp}>
                    <SlKey /> <span>sign up</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* نافذة تسجيل الدخول */}
      {showSignIn && (
        <div className="modal-overlay" onClick={toggleSignIn}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={toggleSignIn}>
              <IoIosCloseCircleOutline  />
            </button>
            <SignIn />
          </div>
        </div>
      )}

      {/* نافذة التسجيل */}
      {showSignUp && (
        <div className="modal-overlay" onClick={toggleSignUp}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={toggleSignUp}>
              <IoIosCloseCircleOutline />
            </button>
            <SignUp />
          </div>
        </div>
      )}
    </>
  )
}