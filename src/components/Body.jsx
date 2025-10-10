import React from 'react';
import Footer from './Footer';
import NavBar from './NavBar';
import { Outlet } from 'react-router-dom';

const Body = () => {

  return (
    <div className='flex flex-col justify-between min-h-screen'>
      <NavBar />
      <div className='flex-1'>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Body;