import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import { addConnection } from '../utils/connectionSlice';

const Connections = () => {
  const dispatch = useDispatch();
  const connectionsData = useSelector(store => store.connection);
  const [loading, setLoading] = useState(false);

  const fetchConnections = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/user/connections`, { withCredentials: true });
      dispatch(addConnection(res?.data?.data));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchConnections();
  }, [])

  return (
    <div className='px-[5%] py-5'>
      <p className='text-3xl text-center font-bold mb-5'>My Connections</p>

      {loading ? (
        <p className='text-center py-10'>Loaging connections...</p>
      ) : (
        !connectionsData || connectionsData.length == 0) ? (
        <p className='text-center py-10 text-red-300'>No connections found</p>
      ) : (
        connectionsData.map((connection) => {
          const { _id, firstName, lastName, photoUrl, about } = connection;
          console.log("🚀 ~ connection:", connection)
          return (
            <div key={_id} className="flex relative bg-base-200 max-w-[600px] mx-auto w-full items-center gap-3 border border-gray-200 rounded-lg p-3 mb-3 shadow-sm">
              <img
                src={photoUrl}
                alt={`${firstName || 'User'}'s avatar`}
                className="w-30 h-30 rounded-full object-cover"
              />
              <div>
                <div className='flex gap-3 items-center'>
                  <p className="font-semibold text-3xl">{firstName} {lastName}</p>
                  <p className='bg-green-200 text-green-700 rounded-full text-xs px-3 py-1'>Connected</p>
                </div>
                <p className="text-gray-300">{about}</p>
              </div>
            </div>
          )
        })
      )}

    </div>
  );
};

export default Connections;
