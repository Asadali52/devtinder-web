import React, { useEffect } from 'react';
import axios from 'axios';
import Footer from './Footer';
import NavBar from './NavBar';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import { API_BASE_URL } from '../constants';
import { addUser } from '../utils/UserSlice';

const Body = () => {
  const dispatch = useDispatch();

  const fetchUser = async () => {
    try {
      const user = await axios.get(API_BASE_URL + '/profile/view', { withCredentials: true })
      dispatch(addUser(user.data))
    } catch (err) {
      console.error('something went wrong', err)
    }
  }

  useEffect(() => {
    fetchUser();
  }, [])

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