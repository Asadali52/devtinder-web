import React, { useEffect } from 'react';
import axios from 'axios';
import Footer from './Footer';
import NavBar from './NavBar';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import { API_BASE_URL } from '../constants';
import { addUser } from '../utils/authSlice';
import { useNavigate } from 'react-router-dom';

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector(store => store.user)

  const fetchUser = async () => {
    if (userData) return;
    try {
      const user = await axios.get(API_BASE_URL + '/profile/view', { withCredentials: true })
      dispatch(addUser(user.data))
    } catch (err) {
      navigate('/login')
      toast.error("Please Login!")
      // console.error('something went wrong', err)
    }
  }

  useEffect(() => {
    fetchUser();
  }, [navigate])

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