import axios from 'axios';
import React from 'react';
import { API_BASE_URL } from '../constants';
import { useDispatch } from 'react-redux';
import { removeUserFromFeed } from '../utils/feedSlice';
import toast from 'react-hot-toast';

const UserCard = ({ user, className, buttons = false }) => {
  const dispatch = useDispatch();

  const handleSendRequest = async (status, userId) => {
    try {
      const res = axios.post(`${API_BASE_URL}/request/send/${status}/${userId}`, {}, { withCredentials: true });
      dispatch(removeUserFromFeed(userId));
      toast.success("Request sent!")
    } catch (err) {
      console.log(err)
    }
  }

  const {
    _id,
    firstName,
    lastName,
    emailId,
    photoUrl,
    about
  } = user;

  return (
    <div className={`items-center gap-3 p-4 bg-base-200 ${className}`}>
      <img src={photoUrl} className='w-full rounded-2xl h-80 object-cover' alt="" />
      <div className='mt-4'>
        <p className='font-bold text-xl'>{firstName}{" "}{lastName}</p>
        <p>{emailId}</p>
        <p className='my-4'><span className='font-bol mr-2'>About:</span> {about}</p>
        {buttons && (
          <div className='mt-4 grid grid-cols-2 gap-4'>
            <button onClick={() => handleSendRequest("ignored", _id)} className='bg-purple-500 w-full py-2 cursor-pointer font-medium hover:bg-purple-600'>Ignore</button>
            <button onClick={() => handleSendRequest("interested", _id)} className='bg-pink-500 w-full py-2 cursor-pointer font-medium hover:bg-pink-600'>Intrested</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCard;