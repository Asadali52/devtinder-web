import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from '../utils/authSlice';
import toast from 'react-hot-toast';

const useProfileHook = () => {
    const user = useSelector(store => store.user);
    const dispatch = useDispatch();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [about, setAbout] = useState(user.about);
    const [emailId, setEmailId] = useState(user.emailId);
    const [lastName, setLastName] = useState(user.lastName);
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

    const handleUpdateProfile = async () => {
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
    return {
        error,
        about,
        loading,
        setAbout,
        firstName,
        lastName,
        isChanged,
        emailId,
        setEmailId,
        photoUrl,
        setPhotoUrl,
        setLastName,
        setFirstName,
        handleUpdateProfile,
    }
};

export default useProfileHook;