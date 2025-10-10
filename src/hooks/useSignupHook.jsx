import axios from 'axios';
import toast from 'react-hot-toast';
import React, { useState } from 'react';
import { API_BASE_URL } from '../constants';
import { useNavigate } from 'react-router-dom';

const useSignupHook = () => {

  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [emailId, setEmailId] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [password, setPassword] = useState('Abc@1234');

  const handleSignup = async () => {

    if (!emailId || !firstName || !lastName || !password) {
      setError('All fields are required!');
      toast.error('All fields are required!');
    }

    try {
      const res = await axios.post(API_BASE_URL + '/signup', {
        firstName,
        lastName,
        emailId,
        password
      }, { withCredentials: true })
      navigate("/login")
      toast.success('Account created successfully!')
    } catch (err) {
      console.error(err.response?.data?.error || 'Something went wrong. Please try again.')
      toast.error(err.response?.data?.error || 'Something went wrong. Please try again.');
    }
  }

  return {
    error,
    emailId,
    password,
    lastName,
    firstName,
    setEmailId,
    setLastName,
    setPassword,
    setFirstName,
    handleSignup
  }
};

export default useSignupHook;