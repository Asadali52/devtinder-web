import axios from 'axios';
import React, { useState } from 'react';
import { API_BASE_URL } from '../constants';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {

  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [emailId, setEmailId] = useState('');
  const [password, setPassword] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');

  const handleSignup = async () => {

    if (!emailId || !firstName || !lastName || !password) {
      setError('All fields are required!')
    }

    try {
      const res = await axios.post(API_BASE_URL + '/signup', {
        firstName,
        lastName,
        emailId,
        password
      }, { withCredentials: true })
      console.log("🚀 ~ handleSignup ~ res:", res)
      navigate("/login")
    } catch (err) {
      console.error("something went wrong", err)
    }
  }

  return (
    <div className='px-[5%] flex justify-center items-center h-[calc(100vh-140px)]'>
      <div className='bg-base-300 space-y-3 shadow shadow-white p-6 w-96 rounded-2xl'>
        <p className='text-center font-bold text-4xl'>Signup</p>

        {error && (
          <p className='text-red-500 text-center bg-red-100 p-2 rounded-md text-sm'>
            {error}
          </p>
        )}

        <div>
          <label className='font-medium'>First Name</label>
          <input
            type='text'
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder='Enter your first Name'
            className='w-full mt-1 p-3 outline-0 border text-sm rounded-md'
          />
        </div>

        <div>
          <label className='font-medium'>Last Name</label>
          <input
            type='text'
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder='Enter your Last Name'
            className='w-full mt-1 p-3 outline-0 border text-sm rounded-md'
          />
        </div>

        <div>
          <label className='font-medium'>Email</label>
          <input
            type='text'
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            placeholder='Enter your Email'
            className='w-full mt-1 p-3 outline-0 border text-sm rounded-md'
          />
        </div>

        <div>
          <label className='font-medium'>Password</label>
          <input
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='Enter your Password'
            className='w-full mt-1 p-3 outline-0 border text-sm rounded-md'
          />
        </div>

        <div>
          <button onClick={handleSignup} className={`w-full cursor-pointer rounded-md text-center p-3 mt-3 font-bold bg-white text-black hover:bg-gray-100`}>
            Signup
          </button>
          <p className='text-center text-sm mt-1'>Already have an Account ? <Link to='/login' className='font-bold'>Login</Link></p>
        </div>

      </div>
    </div>
  );
};

export default Signup;