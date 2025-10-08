import axios from 'axios';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../constants';
import toast from 'react-hot-toast';
import { removeUser } from '../utils/UserSlice';

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const res = await axios.post(`${API_BASE_URL}/logout`, {}, { withCredentials: true });
      toast.success(res.data);
      dispatch(removeUser());
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Logout failed");
    }
  };

  return (
    <div className="flex justify-between items-center bg-base-300 shadow-sm px-[5%]">
      <p onClick={() => navigate("/")} className="font-bold text-xl cursor-pointer py-5">
        DevTinder
      </p>

      <div className="hidden md:flex gap-8 text-sm font-medium">
        <p onClick={() => navigate("/")} className="cursor-pointer hover:text-primary transition">Home</p>
        <p onClick={() => navigate("/explore")} className="cursor-pointer hover:text-primary transition">Explore</p>
        <p onClick={() => navigate("/requests")} className="cursor-pointer hover:text-primary transition">Requests</p>
        <p onClick={() => navigate("/messages")} className="cursor-pointer hover:text-primary transition">Messages</p>
      </div>

      {user ? (
        <div className="flex items-center gap-4">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button">
              <img
                alt={user.firstName || "User"}
                src={user.photoUrl || "/default-avatar.png"}
                className="h-8 w-8 rounded-full border cursor-pointer"
              />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 w-52 p-3 shadow"
            >
              <li><a>Settings</a></li>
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