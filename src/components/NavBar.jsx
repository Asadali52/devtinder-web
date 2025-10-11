import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import useAuthHook from '../hooks/useAuthHook';

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();
  const { handleLogout } = useAuthHook();

  return (
    <div className="flex justify-between items-center bg-base-300 shadow px-[5%] sticky top-0 z-[1000] shadow-white">
      <p onClick={() => navigate("/")} className="font-bold text-xl cursor-pointer py-5">
        DevTinder
      </p>

      <div className="hidden md:flex gap-8 text-sm font-medium">
        <p onClick={() => navigate("/")} className="cursor-pointer hover:text-primary transition">Home</p>
        <p onClick={() => navigate("/profile")} className="cursor-pointer hover:text-primary transition">Profile</p>
        <p onClick={() => navigate("/connections")} className="cursor-pointer hover:text-primary transition">Connections</p>
        <p onClick={() => navigate("/requests")} className="cursor-pointer hover:text-primary transition">Requests</p>
      </div>

      {user ? (
        <div className="flex items-center gap-4">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button">
              <img
                alt={user.firstName || "User"}
                src={user.photoUrl}
                className="h-8 w-8 rounded-full object-cover border cursor-pointer"
              />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 w-52 p-3 shadow"
            >
              <li><a>Settings</a></li>
              <li><a onClick={() => navigate("/connections")}>Connections</a></li>
              <li><a onClick={handleLogout}>Logout</a></li>
            </ul>
          </div>
          <div>
            <p>Welcome, {user?.firstName} {user?.lastName}</p>
          </div>
        </div>
      ) : (
        <p className="cursor-pointer" onClick={() => navigate("/login")}>Login</p>
      )}
    </div>
  );
};

export default NavBar;