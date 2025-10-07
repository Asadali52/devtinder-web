import React from 'react';
import NavBar from './NavBar';
import { Outlet } from 'react-router-dom';
import Footer from './Footer';

const Body = () => {
  return (
    <div className='flex flex-col justify-between min-h-screen'>
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Body;