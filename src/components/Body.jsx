import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Footer from './Footer';
import NavBar from './NavBar';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../constants';
import { addUser } from '../utils/authSlice';

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((store) => store.user);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const res = await axios.get(API_BASE_URL + '/profile/view', { withCredentials: true });
      dispatch(addUser(res.data));
    } catch (err) {
      toast.error("Please Login!");
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (!loading && !userData) {
      navigate('/login');
    }
  }, [loading, userData, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center gap-3 items-center h-screen">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
        <p>Loading...</p>
      </div>
    );
  }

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
