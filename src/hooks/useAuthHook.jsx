import axios from 'axios';
import toast from 'react-hot-toast';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../constants';
import { addUser, removeUser } from '../utils/authSlice';
import { removeFeed } from '../utils/feedSlice';

const useAuthHook = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const [emailId, setEmailId] = useState('');
    const [password, setPassword] = useState('Abc@1234');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    const handleLogin = async () => {
        if (!emailId || !password) {
            setError('Please enter both email and password.');
            toast.error('Please enter both email and password.');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const res = await axios.post(
                `${API_BASE_URL}/login`,
                { emailId, password },
                { withCredentials: true }
            );

            dispatch(addUser(res.data));
            toast.success('Login successful!');
            navigate('/profile');
        } catch (err) {
            const msg = err.response?.data?.error;
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };


    const handleSignup = async () => {
        if (!emailId || !firstName || !lastName || !password) {
            setError('All fields are required!');
            toast.error('All fields are required!');
            return;
        }

        setError('');
        setLoading(true);

        try {
            await axios.post(
                `${API_BASE_URL}/signup`,
                { firstName, lastName, emailId, password },
                { withCredentials: true }
            );
            toast.success('Account created successfully!');
            navigate('/login');
        } catch (err) {
            const msg = err.response?.data?.error || 'Something went wrong. Please try again.';
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            const res = await axios.post(`${API_BASE_URL}/logout`, {}, { withCredentials: true });
            toast.success(res.data);
            dispatch(removeUser());
            dispatch(removeFeed());
            navigate("/login");
        } catch (err) {
            console.error("Logout error:", err);
            toast.error("Logout failed");
        }
    };

    return {
        error,
        loading,
        emailId,
        password,
        setEmailId,
        setPassword,
        firstName,
        lastName,
        setFirstName,
        setLastName,
        handleLogin,
        handleSignup,
        handleLogout
    };
};

export default useAuthHook;