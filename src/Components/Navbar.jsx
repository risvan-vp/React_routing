import React from 'react';
import './style.css';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.png';

function Navbar() {
  return (
    <div>
      <div className='main'>
        <img src={Logo} alt="logo" width='220px' height='100px' />
        <ul className='list'>
          <li className="dropdown">
            <span style={{ fontSize: '20px' }}>Courses ▾</span>
            <ul className="dropdown-menu">
              <li><Link to="/courses/python">Python Full Stack</Link></li>
              <li><Link to="/courses/Html">Html</Link></li>
              <li><Link to="/courses/React11">React</Link></li>
              <li><Link to="/courses/PythonDj">Python Django</Link></li>
            </ul>
          </li>
          <li><Link to="/About">About Us</Link></li>
          <li><Link to="/Gallery">Gallery</Link></li>
          <li><Link to="/Contact">Contact Us</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/register">Register</Link></li>
          <li><Link to="/dashboard">Dashboard</Link></li>

          
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
