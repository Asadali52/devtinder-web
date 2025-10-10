import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../constants';
import { addUser } from '../utils/authSlice';

const ProtectedRoute = ({ children }) => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (!user) {
          const res = await axios.get(API_BASE_URL + '/profile/view', { withCredentials: true });
          dispatch(addUser(res.data));
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [user, dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center gap-3 h-screen">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
