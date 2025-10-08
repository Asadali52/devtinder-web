import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../constants';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/UserSlice';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = () => {

  const [emailId, setEmailId] = useState('asad@example.com');
  const [password, setPassword] = useState('Abc@1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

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

  return (
    <div className='px-[5%] flex justify-center items-center h-[calc(100vh-140px)]'>
      <div className='bg-base-300 space-y-4 shadow shadow-white p-8 w-96 rounded-2xl'>
        <p className='text-center font-bold text-4xl'>Login</p>

        {error && (
          <p className='text-red-500 text-center bg-red-100 p-2 rounded-md text-sm'>
            {error}
          </p>
        )}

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
          <button
            onClick={handleLogin}
            disabled={loading}
            className={`w-full cursor-pointer rounded-md text-center p-3 mt-3 font-bold ${loading
              ? 'bg-gray-400 text-white cursor-not-allowed'
              : 'bg-white text-black hover:bg-gray-100'
              }`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <p className='text-sm text-center mt-1'>Dont have account ? <Link className='font-bold' to="/signup">Signup</Link></p>
        </div>

      </div>
    </div>
  );
};

export default Login;