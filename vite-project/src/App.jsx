import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home'
import Github from './components/Github'
import Overview from './components/Overview';

import './App.css'

function App() {
  return (
    <>
      <div className=''>
        <Navbar />
        <Home />
        <Overview />
     </div>
    </>
  );
}

export default App;
