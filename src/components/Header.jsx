import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/Header.css'
function Header() {
  return (
    <nav className="navbar">
        <div className="navbar-container">
        <div className="navbar-brand">A-Solutions</div>
        <div className="navbar-links">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/certificates">Certificates</Link></li>
                <li><Link to="/skills">Skills</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/resume">Resume</Link></li>
            </ul>
        </div>
        </div>
    </nav>
  )
}

export default Header