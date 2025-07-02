'use client'; 

import React from 'react';

function Navbar () {
  return (
    <div className="relative">
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white/30 backdrop-blur-md rounded-full px-6 py-3 shadow-lg flex items-center space-x-6 text-white">
        <ul className="flex space-x-4">
          {/* <FiHome /> */}
          <li><a href="#home" className="hover:text-blue-300">Home</a></li>
          <li><a href="#overview" className="hover:text-blue-300">Overview</a></li>
          <li><a href="https://davidmajomi.substack.com" className="hover:text-blue-300">Blog</a></li>
          <li><a href="#contact" className="hover:text-blue-300">Contact</a></li>
        </ul>
      </nav>
    </div>

  );
};

export default Navbar;
