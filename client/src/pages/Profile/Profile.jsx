import { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FiMapPin,
  FiMessageSquare,
  FiCalendar,
  FiUser,
} from "react-icons/fi";

import { userService } from "../../services/user.service";

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isFollowing, setIsFollowing] =
    useState(false);

  const [followersCount, setFollowersCount] =
    useState(0);

  const [followingLoading, setFollowingLoading] =
    useState(false);

  const fetchProfile = useCallback(async () => {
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
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleFollow = async () => {
    if (!isAuthenticated) return;

    try {
      setFollowingLoading(true);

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
    } catch (error) {
      console.error(error);
    } finally {
      setFollowingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-white">
        Loading Profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-red-400">
        User not found
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-center">

          {profile.user.avatar ? (
            <img
              src={profile.user.avatar}
              alt={profile.user.fullName}
              className="h-28 w-28 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-cyan-500/20">
              <FiUser
                size={50}
                className="text-cyan-400"
              />
            </div>
          )}

          <div className="flex-1">

            <h1 className="text-4xl font-bold text-white">
              {profile.user.fullName}
            </h1>

            <p className="mt-2 text-slate-400">
              @{profile.user.username}
            </p>

            <div className="mt-6 flex flex-wrap gap-6 text-slate-300">

              <div className="flex items-center gap-2">
                <FiMapPin />
                <span>
                  {profile.totalPlaces} Places
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FiMessageSquare />
                <span>
                  {profile.totalExperiences} Reviews
                </span>
              </div>

              <div className="flex items-center gap-2">
                👥
                <span>
                  {followersCount} Followers
                </span>
              </div>

              <div className="flex items-center gap-2">
                ➜
                <span>
                  {profile.followingCount} Following
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FiCalendar />
                <span>
                  Joined{" "}
                  {new Date(
                    profile.user.createdAt
                  ).toLocaleDateString()}
                </span>
              </div>

            </div>

            {user?.id !== profile.user._id && (
              <button
                onClick={handleFollow}
                disabled={followingLoading}
                className={`mt-8 rounded-2xl px-8 py-3 font-semibold transition ${
                  isFollowing
                    ? "bg-white/10 text-white hover:bg-red-500"
                    : "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                }`}
              >
                {followingLoading
                  ? "Please wait..."
                  : isFollowing
                  ? "Following"
                  : "Follow"}
              </button>
            )}

          </div>

        </div>
      </div>

            {/* Places */}

      <div className="mt-14">
        <h2 className="mb-6 text-3xl font-bold text-white">
          Places Shared
        </h2>

        {profile.places.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">
            No places shared yet.
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {profile.places.map((place) => (
              <div
                key={place._id}
                onClick={() =>
                  navigate(`/place/${place._id}`)
                }
                className="cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400"
              >
                <img
                  src={
                    place.images?.[0]?.url ||
                    "https://placehold.co/600x400"
                  }
                  alt={place.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-semibold text-white">
                    {place.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {place.city}, {place.state}
                  </p>

                  <p className="mt-3 line-clamp-2 text-sm text-slate-300">
                    {place.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
                    <span>{place.category}</span>
                    <span>{place.budget}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Experiences */}

      <div className="mt-16">
        <h2 className="mb-6 text-3xl font-bold text-white">
          Experiences Shared
        </h2>

        {profile.experiences.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">
            No experiences shared yet.
          </div>
        ) : (
          <div className="space-y-6">
            {profile.experiences.map(
              (experience) => (
                <div
                  key={experience._id}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">
                        {experience.title}
                      </h3>

                      <p className="mt-2 text-cyan-400">
                        ⭐ {experience.rating}/5
                      </p>

                      <p className="mt-4 line-clamp-3 text-slate-300">
                        {experience.story}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        navigate(
                          `/place/${experience.place._id}`
                        )
                      }
                      className="rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                      View Place
                    </button>
                  </div>

                  {experience.images?.length >
                    0 && (
                    <div className="mt-6 flex gap-4 overflow-x-auto">
                      {experience.images.map(
                        (image) => (
                          <img
                            key={image._id}
                            src={image.url}
                            alt=""
                            className="h-28 w-40 rounded-2xl object-cover"
                          />
                        )
                      )}
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Profile;