import axios from 'axios';
import toast from 'react-hot-toast';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { API_BASE_URL } from '../constants';
import { addUser } from '../utils/authSlice';
import { useNavigate } from 'react-router-dom';

const useLoginHook = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailId, setEmailId] = useState('asad@example.com');
  const [password, setPassword] = useState('Abc@1234');

  const handleLogin = async () => {

    if (!emailId || !password) {
      setError('Please enter both email and password.')
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/login`, {
        emailId,
        password
      }, { withCredentials: true });

      dispatch(addUser(res.data));
      navigate("/")
      toast.success('Login Successfully!')

    } catch (err) {
      console.error(err);
      setError(err.response.data?.message || 'Invalid email or password.');

    } finally {
      setLoading(false);
    }
  }
  return {
    error,
    loading,
    emailId,
    password,
    setEmailId,
    setPassword,
    handleLogin,
  }
};

export default useLoginHook;