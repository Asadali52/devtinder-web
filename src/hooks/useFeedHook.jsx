import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { API_BASE_URL } from '../constants';
import { addFeed } from '../utils/feedSlice';

const useFeedHook = () => {
    const feed = useSelector(store => store.feed);
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        if (feed) return;
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE_URL}/feed`, { withCredentials: true });
            dispatch(addFeed(res?.data?.data))
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData();
    }, [])

    return {
        loading, feed
    }
}

export default useFeedHook;
