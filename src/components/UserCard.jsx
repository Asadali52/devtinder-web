import React from 'react';

const UserCard = ({ user, className }) => {
    const { firstName, lastName, emailId, photoUrl, about, createdAt, updatedAt } = user;
    return (
        <div className={`items-center gap-3 p-4 bg-base-200 ${className}`}>
            <img src={photoUrl} className='w-full rounded-2xl h-80 object-cover' alt="" />
            <div className='mt-4'>
                <p className='font-bold text-xl'>{firstName}{" "}{lastName}</p>
                <p>{emailId}</p>
                <p className='my-4'><span className='font-bold mr-2'>About:</span> {about}</p>
                {createdAt && <p><span className='font-bold mr-2'>Created At:</span> {createdAt.slice(0, 10)}</p>}
                {updatedAt && <p><span className='font-bold mr-2'>Last updated At:</span> {updatedAt.slice(0, 10)}</p>}
            </div>
        </div>
    );
};

export default UserCard;