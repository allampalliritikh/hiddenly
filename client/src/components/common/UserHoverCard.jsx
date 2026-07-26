import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { userService } from "../../services/user.service";

const UserHoverCard = ({
  username,
  children,
}) => {
  const [open, setOpen] = useState(false);

  const [profile, setProfile] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [isFollowing, setIsFollowing] =
    useState(false);

  const [followersCount, setFollowersCount] =
    useState(0);

  const timeoutRef = useRef(null);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const response =
        await userService.getProfile(username);

      setProfile(response.data);

      setIsFollowing(
        response.data.isFollowing
      );

      setFollowersCount(
        response.data.followersCount
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      const response =
        await userService.toggleFollow(
          profile.user._id
        );

      setIsFollowing(
        response.data.isFollowing
      );

      setFollowersCount(
        response.data.followersCount
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => {
        clearTimeout(timeoutRef.current);

        setOpen(true);

        if (!profile) {
          fetchProfile();
        }
      }}
      onMouseLeave={() => {
        timeoutRef.current =
          setTimeout(() => {
            setOpen(false);
          }, 150);
      }}
    >
      <Link to={`/profile/${username}`}>
        {children}
      </Link>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-3 w-80 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">

          {loading ? (
            <div className="text-center text-slate-500">
              Loading...
            </div>
          ) : (
            profile && (
              <>
                <div className="flex items-center gap-4">

                  {profile.user.avatar ? (
                    <img
                      src={
                        profile.user.avatar
                      }
                      alt=""
                      className="h-20 w-20 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-20 w-20 rounded-full bg-blue-600" />
                  )}

                  <div>

                    <h3 className="text-xl font-bold text-slate-900">
                      {profile.user.fullName}
                    </h3>

                    <p className="text-slate-500">
                      @{profile.user.username}
                    </p>

                  </div>

                </div>

                <p className="mt-5 text-slate-600">
                  {profile.user.bio ||
                    "No bio yet."}
                </p>

                <div className="mt-6 flex justify-between text-center">

                  <div>
                    <h4 className="text-xl font-bold text-slate-900">
                      {profile.totalPlaces}
                    </h4>

                    <p className="text-sm text-slate-500">
                      Places
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-900">
                      {profile.totalExperiences}
                    </h4>

                    <p className="text-sm text-slate-500">
                      Reviews
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-900">
                      {followersCount}
                    </h4>

                    <p className="text-sm text-slate-500">
                      Followers
                    </p>
                  </div>

                </div>

                <button
                  onClick={handleFollow}
                  className={`mt-6 w-full rounded-2xl py-3 font-semibold transition ${
                    isFollowing
                      ? "bg-slate-100 text-slate-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {isFollowing
                    ? "Following"
                    : "Follow"}
                </button>
              </>
            )
          )}

        </div>
      )}
    </div>
  );
};

export default UserHoverCard;