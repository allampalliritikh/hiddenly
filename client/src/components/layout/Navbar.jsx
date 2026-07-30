import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiOutlineMap, HiOutlinePlusCircle } from "react-icons/hi2";
import {
  FiAward,
  FiChevronDown,
  FiFolder,
  FiLogOut,
  FiSearch,
  FiShield,
  FiUser,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../common/NotificationBell";
import GlobalSearchModal from "../common/GlobalSearchModal";

function Navbar() {
  const navigate = useNavigate();

  const { user, isAuthenticated, logout } = useAuth();

  const [showSearch, setShowSearch] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setShowMenu(false);
  };

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-blue-50 text-blue-600"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  const menuLinkClass =
    "flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50";

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-blue-600"
          >
            Hiddenly
          </Link>

          {/* Primary nav — kept minimal */}
          <div className="hidden items-center gap-1 md:flex">
            <NavLink to="/" className={navClass} end>
              Home
            </NavLink>

            <NavLink to="/explore" className={navClass}>
              Explore
            </NavLink>

            <NavLink to="/map" className={navClass}>
              Map
            </NavLink>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSearch(true)}
            title="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <FiSearch size={18} />
          </button>

          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className={navClass}>
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="ml-1 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow"
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/add-place"
                className="hidden items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow sm:flex"
              >
                <HiOutlinePlusCircle size={18} />
                Add Place
              </NavLink>

              <NotificationBell />

              {/* Profile dropdown — everything secondary lives here */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setShowMenu((v) => !v)}
                  className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 transition hover:bg-slate-100"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.fullName}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
                      <FiUser
                        size={15}
                        className="text-blue-600"
                      />
                    </div>
                  )}

                  <FiChevronDown
                    size={14}
                    className={`text-slate-400 transition ${
                      showMenu ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showMenu && (
                  <div className="absolute right-0 top-12 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-2 shadow-xl">
                    <div className="border-b border-slate-100 px-4 pb-3">
                      <p className="truncate font-semibold text-slate-900">
                        {user.fullName}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        @{user.username}
                      </p>
                    </div>

                    <Link
                      to={`/profile/${user.username}`}
                      onClick={() => setShowMenu(false)}
                      className={menuLinkClass}
                    >
                      <FiUser size={16} />
                      My Profile
                    </Link>

                    <Link
                      to="/add-place"
                      onClick={() => setShowMenu(false)}
                      className={`${menuLinkClass} sm:hidden`}
                    >
                      <HiOutlinePlusCircle size={16} />
                      Add Place
                    </Link>

                    <Link
                      to="/collections"
                      onClick={() => setShowMenu(false)}
                      className={menuLinkClass}
                    >
                      <FiFolder size={16} />
                      Collections
                    </Link>

                    <Link
                      to="/leaderboard"
                      onClick={() => setShowMenu(false)}
                      className={menuLinkClass}
                    >
                      <FiAward size={16} />
                      Leaderboard
                    </Link>

                    {user.role === "admin" && (
                      <Link
                        to="/admin"
                        onClick={() => setShowMenu(false)}
                        className={menuLinkClass}
                      >
                        <FiShield size={16} />
                        Admin Panel
                      </Link>
                    )}

                    <div className="mt-1 border-t border-slate-100 pt-1">
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                      >
                        <FiLogOut size={16} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Secondary nav row for small screens */}
      <div className="flex items-center gap-1 border-t border-slate-100 px-6 py-2 md:hidden">
        <NavLink to="/" className={navClass} end>
          Home
        </NavLink>
        <NavLink to="/explore" className={navClass}>
          Explore
        </NavLink>
        <NavLink to="/map" className={navClass}>
          Map
        </NavLink>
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