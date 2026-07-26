import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiSearch, FiUser, FiX } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import { userService } from "../../services/user.service";

const FollowListModal = ({
  username,
  type,
  onClose,
  onFollowChange,
}) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [pendingId, setPendingId] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchList = async () => {
      try {
        setLoading(true);

        const response =
          type === "followers"
            ? await userService.getFollowers(username)
            : await userService.getFollowing(username);

        if (active) {
          setUsers(response.data);
        }
      } catch (error) {
        console.error(error);

        toast.error(
          "Unable to load list right now."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchList();

    return () => {
      active = false;
    };
  }, [username, type]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);

    return () =>
      document.removeEventListener(
        "keydown",
        handleEscape
      );
  }, [onClose]);

  const handleToggleFollow = async (targetUser) => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    if (pendingId) return;

    try {
      setPendingId(targetUser._id);

      const response = await userService.toggleFollow(
        targetUser._id
      );

      const nowFollowing = response.data.isFollowing;

      setUsers((prev) =>
        prev.map((u) =>
          u._id === targetUser._id
            ? { ...u, isFollowing: nowFollowing }
            : u
        )
      );

      if (onFollowChange) {
        onFollowChange(targetUser._id, nowFollowing);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update follow status."
      );
    } finally {
      setPendingId(null);
    }
  };

  const goToProfile = (username) => {
    onClose();
    navigate(`/profile/${username}`);
  };

  const filteredUsers = users.filter((u) => {
    const q = query.trim().toLowerCase();

    if (!q) return true;

    return (
      u.fullName?.toLowerCase().includes(q) ||
      u.username?.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <h3 className="text-xl font-bold capitalize text-slate-900">
            {type}
          </h3>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Search */}

        <div className="border-b border-slate-100 p-4">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${type}...`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* List */}

        <div className="flex-1 overflow-y-auto p-3">
          {loading ? (
            <div className="space-y-3 p-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 animate-pulse"
                >
                  <div className="h-12 w-12 rounded-full bg-slate-100" />

                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-32 rounded bg-slate-100" />
                    <div className="h-3 w-20 rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                <FiUser
                  size={28}
                  className="text-blue-600"
                />
              </div>

              <p className="text-slate-400">
                {query
                  ? "No matches found."
                  : type === "followers"
                  ? "No followers yet."
                  : "Not following anyone yet."}
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredUsers.map((u) => (
                <div
                  key={u._id}
                  className="flex items-center justify-between gap-3 rounded-2xl p-3 transition hover:bg-slate-50"
                >
                  <button
                    onClick={() =>
                      goToProfile(u.username)
                    }
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    {u.avatar ? (
                      <img
                        src={u.avatar}
                        alt={u.fullName}
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50">
                        <FiUser className="text-blue-600" />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-900">
                        {u.fullName}
                      </p>

                      <p className="truncate text-sm text-slate-400">
                        @{u.username}
                      </p>
                    </div>
                  </button>

                  {!u.isSelf && (
                    <button
                      onClick={() =>
                        handleToggleFollow(u)
                      }
                      disabled={
                        pendingId === u._id
                      }
                      className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition disabled:opacity-60 ${
                        u.isFollowing
                          ? "border border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:text-red-600"
                          : "bg-blue-600 text-white shadow-sm hover:bg-blue-700"
                      }`}
                    >
                      {pendingId === u._id
                        ? "..."
                        : u.isFollowing
                        ? "Following"
                        : "Follow"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FollowListModal;