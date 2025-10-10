import axios from 'axios';
import React, { useEffect } from 'react';
import { API_BASE_URL } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import { addFeed } from '../utils/feedSlice';
import UserCard from './UserCard';

const Feed = () => {
  const feed = useSelector(store => store.feed);
  const dispatch = useDispatch();

  const fetchData = async () => {
    if (feed) return;
    try {
      const res = await axios.get(`${API_BASE_URL}/feed`, { withCredentials: true });
      dispatch(addFeed(res.data.data))
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <div className='px-[5%] py-5'>
      <div className='grid grid-cols-4 max-[1100px]:grid-cols-3 max-[800px]:grid-cols-2 max-[600px]:grid-cols-1 gap-4'>
        {!feed ? (
          <p>Loading....</p>
        ) : (
          feed.map((user) => (
            <UserCard key={user._id} user={user} />
          ))
        )}
      </div>
    </div>
  );
};

export default Feed;