import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import { addRequest, removeRequest } from '../utils/requestsSlice';

const Request = () => {
  const dispatch = useDispatch();
  const requests = useSelector(store => store.request);
  const [loading, setLoading] = useState(false);

  const handleReviewRequest = async (status, _id) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/request/review/${status}/${_id}`, {}, { withCredentials: true });
      dispatch(removeRequest(_id))
    } catch (err) {
      console.log(err);
    }
  }

  const fetchrequests = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/user/requests/received`, { withCredentials: true });
      dispatch(addRequest(res?.data?.data));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchrequests();
  }, [])

  return (
    <div className='px-[5%] py-5'>
      <p className='text-3xl text-center font-bold mb-5'>Connection Requests</p>


      {loading ? (
        <p className='text-center py-10'>Loading requests...</p>
      ) : !requests || requests.length === 0 ? (
        <p className='text-center py-10 text-red-300'>No requests found</p>
      ) : (
        requests.map((request) => {
          const { _id, firstName, lastName, photoUrl, about } = request.fromUserId;

          return (
            <div
              key={_id}
              className="flex max-w-[600px] bg-base-200 mx-auto w-full items-center gap-3 border border-gray-200 rounded-lg p-3 mb-3 shadow-sm"
            >
              <img
                src={photoUrl}
                alt={`${firstName || 'User'}'s avatar`}
                className="w-30 h-30 rounded-full object-cover"
              />
              <div>
                <div>
                  <div className='flex gap-3 items-center'>
                    <p className="font-semibold text-3xl">{firstName} {lastName}</p>
                    <p className='bg-red-200 text-red-700 rounded-full text-xs px-3 py-1'>Pending</p>
                  </div>
                  <p className="text-gray-300">{about}</p>
                </div>
                <div className='mt-4 flex gap-3'>
                  <button onClick={() => handleReviewRequest("rejected", request._id)} className='bg-purple-500 w-[120px] py-2 cursor-pointer font-medium hover:bg-purple-600'>Reject</button>
                  <button onClick={() => handleReviewRequest("accepted", request._id)} className='bg-pink-500 w-[120px] py-2 cursor-pointer font-medium hover:bg-pink-600'>Accept</button>
                </div>
              </div>
            </div>
          );
        })
      )}

    </div >
  );
};

export default Request;
