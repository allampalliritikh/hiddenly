import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiOutlineMap, HiOutlinePlusCircle } from "react-icons/hi2";
import { FiLogOut, FiUser } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../common/NotificationBell";

function Navbar() {
  const navigate = useNavigate();

  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-3 py-2 transition ${
      isActive
        ? "bg-cyan-500/15 text-cyan-400"
        : "text-slate-300 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-cyan-400"
        >
          Hiddenly
        </Link>

        <div className="flex items-center gap-2">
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

          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className={navClass}>
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="ml-2 rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NotificationBell />

              <NavLink
                to={`/profile/${user.username}`}
                className={navClass}
              >
                <FiUser size={18} />
                {user.fullName}
              </NavLink>

              <button
                onClick={handleLogout}
                className="ml-2 flex items-center gap-2 rounded-xl border border-red-500 px-4 py-2 text-red-400 transition hover:bg-red-500 hover:text-white"
              >
                <FiLogOut size={18} />
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;