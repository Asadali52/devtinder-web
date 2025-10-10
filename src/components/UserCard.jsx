import React from 'react';

const UserCard = ({ user }) => {
    return (
        <div key={user._id} className='items-center gap-3 p-4 bg-base-200'>
            <img src={user.photoUrl} className='w-full' alt="" />
            <div className='mt-4'>
                <p className='font-bold text-xl'>{user.firstName}{" "}{user.lastName}</p>
                <p>{user.emailId}</p>
            </div>
        </div>
    );
};

export default UserCard;