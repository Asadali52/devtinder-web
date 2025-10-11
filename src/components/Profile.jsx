import React from 'react';
import EditProfile from './EditProfile';
import { useSelector } from 'react-redux';

const Profile = () => {

  const user = useSelector(store => store.user);
  return (
    <div className='py-10'>
      {user &&
        <EditProfile />
      }
    </div>
  );
};

export default Profile;