import React from 'react';
import { FiHome } from "react-icons/fi";
import ReactDOM from 'react-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import '../css/Navbar.css'; // Make sure to create this file

function Navbar () {
  return (
    <div className="relative">
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white/30 backdrop-blur-md rounded-full px-6 py-3 shadow-lg flex items-center space-x-6 text-white">
        <ul className="flex space-x-4">
          {/* <FiHome /> */}
          <li><a href="/" className="hover:text-blue-300">Home</a></li>
          <li><a href="/" className="hover:text-blue-300">Overview</a></li>
          <li><a href="/" className="hover:text-blue-300">Services</a></li>
          <li><a href="/" className="hover:text-blue-300">Contact</a></li>
        </ul>
      </nav>
    </div>

  );
};

export default Navbar;
