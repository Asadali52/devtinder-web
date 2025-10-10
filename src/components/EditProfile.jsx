import React, { useEffect, useState } from 'react';
import UserCard from './UserCard';
import axios from 'axios';
import { API_BASE_URL } from '../constants';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/authSlice';
import toast from 'react-hot-toast';

const EditProfile = ({ user }) => {

  const dispatch = useDispatch();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [about, setAbout] = useState(user.about);
  const [emailId, setEmailId] = useState(user.emailId);
  const [lastName, setLasrName] = useState(user.lastName);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [firstName, setFirstName] = useState(user.firstName);
  const [isChanged, setIsChanged] = useState(false);

  useEffect(() => {
    if (
      firstName !== user.firstName ||
      lastName !== user.lastName ||
      about !== user.about ||
      photoUrl !== user.photoUrl ||
      emailId !== user.emailId
    ) {
      setIsChanged(true);
    } else {
      setIsChanged(false);
    }
  }, [firstName, lastName, about, emailId, photoUrl])

  const updateProfile = async () => {
    setLoading(true);
    try {
      const res = await axios.patch(`${API_BASE_URL}/profile/edit`, {
        firstName, lastName, emailId, about, photoUrl
      }, { withCredentials: true })
      dispatch(addUser(res.data.data))
      toast.success(res.data.message)
    } catch (err) {
      setError('error');
      toast.error("Something went wrong!")
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='px-[5%] flex justify-center gap-10'>
      <div className='bg-base-300 space-y-4 shadow shadow-white p-8 w-96 rounded-2xl'>
        <p className='text-center font-bold text-4xl'>Edit Profile</p>

        {error && (
          <p className='text-red-500 border-2 border-red-500 text-center bg-red-100 p-2 rounded-md text-sm'>
            {error}
          </p>
        )}

        <div>
          <label className='font-medium'>First Name</label>
          <input
            type='text'
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder='Enter First Name'
            className='w-full mt-1 p-3 outline-0 border text-sm rounded-md'
          />
        </div>
        <div>
          <label className='font-medium'>Last Name</label>
          <input
            type='text'
            value={lastName}
            onChange={(e) => setLasrName(e.target.value)}
            placeholder='Enter Last Name'
            className='w-full mt-1 p-3 outline-0 border text-sm rounded-md'
          />
        </div>
        <div>
          <label className='font-medium'>Photo Url</label>
          <input
            type='text'
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
            placeholder='Enter Photo url'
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
          <label className='font-medium'>About</label>
          <textarea
            type='About'
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder='Enter your Password'
            className='w-full mt-1 p-3 outline-0 min-h-[120px] border text-sm rounded-md'
          />
        </div>

        <div>
          <button
            disabled={!isChanged || loading}
            onClick={updateProfile}
            className={`w-full rounded-md text-center p-3 mt-3 font-bold
            ${loading || !isChanged ? 'bg-gray-400 text-white cursor-not-allowed' : 'bg-white text-black hover:bg-gray-100'}`}
          >
            {loading ? 'Updating...' : 'Update'}
          </button>
        </div>

      </div>
      <UserCard
        user={{ firstName, lastName, about, photoUrl, emailId, createdAt: user.createdAt, updatedAt: user.updatedAt }}
        className="rounded-2xl shadow shadow-white w-96"
      />
    </div>
  );
};

export default EditProfile;