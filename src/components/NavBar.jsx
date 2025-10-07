import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const NavBar = () => {

  const user = useSelector(store => store.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/signup')
    }
  }, [user])

  return (
    <div className="flex justify-between items-center bg-base-300 shadow-sm px-[5%]">
      <p className='font-bold text-xl cursor-pointer py-5'>DevTinder</p>
      {user ? (
        <div className='flex items-center gap-4'>
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button">
              <img alt={user.firstName} src={user.photoUrl} className='h-8 w-8 rounded-full border' />
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 w-52 p-3 shadow">
              <li><a>Settings</a></li>
              <li><a>Logout</a></li>
            </ul>
          </div>
          <div>
            <p>Welcome, {user?.firstName} {user?.lastName}</p>
          </div>
        </div>
      ) : (
        <p>Login</p>
      )}
    </div>
  );
};

export default NavBar;