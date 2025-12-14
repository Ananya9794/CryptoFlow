import React from 'react'
import './header.css'
import { IoMenuSharp } from "react-icons/io5";

const Header = () => {
  return (
    <>
        <div className='navbar'>
            <div className='logo'>
                <span>Crypto</span>
                <span>Flow</span>
            </div>
            <div className='nav'>
                <ul className='nav-link'>
                     <li><a href="/">Home</a></li>
                    <li><a href="/feature">Features</a></li>
                    <li> <a href="/work">How it works</a> </li>
                    <li><a href="/testimonials">Testimonials</a></li>
                    <li><a href="/price">pricing</a></li>
                    <li><a href="/faq">FAQ</a></li>
                </ul>
            </div>
            <div className='nav-btn'>
                <button>Login</button>
                <button>Buy Now</button>
            </div>
            <div className='burgur-icon'><IoMenuSharp /></div>
        </div>
    </>
  )
}

export default Header;