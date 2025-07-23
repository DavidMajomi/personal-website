'use client'; 

import React from 'react';
import Main from './components/Main'
import Navbar from './components/Navbar';
import Overview from './components/Overview';

export default function Home() {
  return (
    <>
      <div className=''>
        {/* <h1>Hey</h1> */}
        <Navbar />
        <Main />
        <Overview />
     </div>
    </>
  );
}
