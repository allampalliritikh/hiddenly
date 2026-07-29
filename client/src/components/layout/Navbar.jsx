import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiOutlineMap, HiOutlinePlusCircle } from "react-icons/hi2";
import { FiLogOut, FiUser, FiSearch, FiFolder, FiShield, FiAward } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../common/NotificationBell";
import GlobalSearchModal from "../common/GlobalSearchModal";

function Navbar() {
  const navigate = useNavigate();

  const { user, isAuthenticated, logout } = useAuth();

  const [showSearch, setShowSearch] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-blue-50 text-blue-600"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-blue-600"
        >
          Hiddenly
        </Link>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowSearch(true)}
            className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-500 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700"
          >
            <FiSearch size={16} />
            Search
          </button>

          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          <NavLink to="/explore" className={navClass}>
            <HiOutlineMap size={18} />
            Explore
          </NavLink>

          <NavLink to="/map" className={navClass}>
            <HiOutlineMap size={18} />
            Map
          </NavLink>

          <NavLink to="/add-place" className={navClass}>
            <HiOutlinePlusCircle size={18} />
            Add Place
          </NavLink>

          <NavLink
            to="/leaderboard"
            className={navClass}
            title="Leaderboard"
          >
            <FiAward size={18} />
          </NavLink>

          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className={navClass}>
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="ml-2 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow"
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NotificationBell />

              <NavLink to="/collections" className={navClass}>
                <FiFolder size={18} />
                Collections
              </NavLink>

              {user?.role === "admin" && (
                <NavLink to="/admin" className={navClass}>
                  <FiShield size={18} />
                  Admin
                </NavLink>
              )}

              <NavLink
                to={`/profile/${user.username}`}
                className={navClass}
              >
                <FiUser size={18} />
                {user.fullName}
              </NavLink>

              <button
                onClick={handleLogout}
                className="ml-2 flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                <FiLogOut size={18} />
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {showSearch && (
        <GlobalSearchModal
          onClose={() => setShowSearch(false)}
        />
      )}
    </nav>
  );
}

export default Navbar;