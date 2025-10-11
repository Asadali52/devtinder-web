import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import { addFeed } from '../utils/feedSlice';
import UserCard from './UserCard';

const Feed = () => {
  const feed = useSelector(store => store.feed);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (feed) return;
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/feed`, { withCredentials: true });
      dispatch(addFeed(res.data.data))
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <div className='px-[5%] py-5'>
      <div className='grid grid-cols-4 max-[1100px]:grid-cols-3 max-[800px]:grid-cols-2 max-[600px]:grid-cols-1 gap-4'>
        {loading ? (
          <p className='text-center col-span-full py-10'>Loading....</p>
        ) : (!feed || feed.length === 0) ? (
          <p className='text-center col-span-full py-10 text-3xl text-red-500'>No Feed Found</p>
        ) : (
          feed.map((user) => (
            <UserCard buttons={true} key={user._id} user={user} />
          ))
        )}
      </div>
    </div>
  );
};

export default Feed;