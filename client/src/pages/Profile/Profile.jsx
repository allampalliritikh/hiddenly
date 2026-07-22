import {
  useEffect,
  useState,
  useCallback,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FiMapPin,
  FiMessageSquare,
  FiCalendar,
  FiUser,
  FiEdit,
  FiShare2,
  FiUsers,
  FiCamera,
  FiStar,
  FiGlobe,
  FiHeart,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import toast from "react-hot-toast";

import { userService } from "../../services/user.service";
import { placeService } from "../../services/place.service";
import FollowListModal from "./FollowListModal";

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useAuth();

  // AuthContext's user object carries `.id` right after
  // login/register, but `._id` after a profile update
  // (since that flow stores the raw Mongoose document).
  // Normalize so ownership checks always work.
  const currentUserId = user?.id || user?._id;

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isFollowing, setIsFollowing] =
    useState(false);

  const [followersCount, setFollowersCount] =
    useState(0);

  const [followingLoading, setFollowingLoading] =
    useState(false);

  const [activeTab, setActiveTab] =
    useState("places");

  const [followModal, setFollowModal] =
    useState(null);

  const [savedPlaces, setSavedPlaces] =
    useState([]);

  const [savedLoading, setSavedLoading] =
    useState(false);

  const [savedLoaded, setSavedLoaded] =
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

  const isOwnProfile =
    Boolean(profile) &&
    currentUserId === profile.user._id;

  const fetchSavedPlaces = useCallback(
    async () => {
      try {
        setSavedLoading(true);

        const response =
          await placeService.getSavedPlaces();

        setSavedPlaces(response.data);
        setSavedLoaded(true);
      } catch (error) {
        console.error(error);
      } finally {
        setSavedLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (
      activeTab === "saved" &&
      isOwnProfile &&
      !savedLoaded
    ) {
      fetchSavedPlaces();
    }
  }, [
    activeTab,
    isOwnProfile,
    savedLoaded,
    fetchSavedPlaces,
  ]);

  // Reset the cached "Saved" tab data whenever the
  // viewed profile changes (e.g. navigating between
  // users), so stale data from a previous profile never
  // leaks through.
  useEffect(() => {
    setSavedPlaces([]);
    setSavedLoaded(false);
  }, [username]);

  // Following/unfollowing someone from inside the
  // Followers/Following modal only changes what's shown
  // on THIS profile page when you're managing your own
  // "Following" list — reflect that locally.
  const handleModalFollowChange = (
    _targetUserId,
    nowFollowing
  ) => {
    if (isOwnProfile && followModal === "following") {
      setProfile((prev) => ({
        ...prev,
        followingCount: Math.max(
          0,
          prev.followingCount +
            (nowFollowing ? 1 : -1)
        ),
      }));
    }
  };

  if (loading) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 animate-pulse">

      <div className="h-72 rounded-[32px] bg-slate-800/70" />

      <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-5">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-36 rounded-3xl bg-slate-800/70"
          />
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-[420px] rounded-[28px] bg-slate-800/70"
          />
        ))}
      </div>

    </section>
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
    <section className="mx-auto max-w-7xl animate-in fade-in duration-500 px-6 py-12">

      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 shadow-2xl backdrop-blur-2xl">

  {/* Cover */}
  <div className="relative h-72 overflow-hidden">

    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-sky-500 to-indigo-600" />

    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600')] bg-cover bg-center opacity-20" />

    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />

    <button
      className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 backdrop-blur-xl transition hover:bg-black/60"
    >
      <FiCamera className="text-white" />
    </button>

  </div>

  <div className="relative px-8 pb-10">

    {/* Avatar */}

    <div className="-mt-20 flex flex-col items-center lg:flex-row lg:items-end lg:justify-between">

      <div className="flex flex-col items-center lg:flex-row lg:items-end">

        <div className="relative">

          {profile.user.avatar ? (
            <img
              src={profile.user.avatar}
              alt={profile.user.fullName}
              className="h-40 w-40 rounded-full border-[6px] border-slate-900 object-cover shadow-[0_15px_45px_rgba(0,0,0,.45)]"
            />
          ) : (
            <div className="flex h-40 w-40 items-center justify-center rounded-full border-[6px] border-slate-900 bg-cyan-500/20">
              <FiUser
                size={72}
                className="text-cyan-400"
              />
            </div>
          )}

          <div className="absolute bottom-3 right-3 h-6 w-6 rounded-full border-4 border-slate-900 bg-green-400" />

        </div>

        <div className="mt-6 text-center lg:ml-8 lg:mt-0 lg:text-left">

          <h1 className="text-5xl font-black tracking-tight text-white">

            {profile.user.fullName}

          </h1>

          <p className="mt-2 text-xl text-cyan-400">

            @{profile.user.username}

          </p>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-300 lg:mx-0">

            Discovering underrated cafés, hidden viewpoints,
            authentic street food, and unforgettable local
            experiences across India.

          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-sm text-slate-400 lg:justify-start">

            <span className="flex items-center gap-2">

              <FiMapPin />

              India

            </span>

            <span className="flex items-center gap-2">

              <FiCalendar />

              Joined{" "}
              {new Date(
                profile.user.createdAt
              ).getFullYear()}

            </span>

            <span className="flex items-center gap-2">

              <FiGlobe />

              Explorer

            </span>

          </div>

        </div>

      </div>

      {/* Actions */}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:mt-0">

        {currentUserId === profile.user._id ? (

          <button
  onClick={() => navigate("/profile/edit")}
  className="flex items-center gap-2 rounded-2xl bg-cyan-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 hover:scale-105"
>
            <FiEdit />

            Edit Profile

          </button>

        ) : (

          <button
            onClick={handleFollow}
            disabled={followingLoading}
            className={`rounded-2xl px-8 py-3 font-semibold transition ${
              isFollowing
                ? "border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10"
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

        <button
          className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-white transition hover:border-cyan-400"
        >
          <FiShare2 />

          Share

        </button>

      </div>

    </div>

  </div>

</div>

{/* ========================= STATS ========================= */}

<div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-5">

  {/* Places */}

  <div className="group rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400">

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">

      <FiMapPin
        size={26}
        className="text-cyan-400"
      />

    </div>

    <h2 className="text-4xl font-black text-white">

      {profile.totalPlaces}

    </h2>

    <p className="mt-2 text-sm text-slate-400">

      Places Shared

    </p>

  </div>

  {/* Experiences */}

  <div className="group rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400">

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/10">

      <FiMessageSquare
        size={26}
        className="text-yellow-400"
      />

    </div>

    <h2 className="text-4xl font-black text-white">

      {profile.totalExperiences}

    </h2>

    <p className="mt-2 text-sm text-slate-400">

      Experiences

    </p>

  </div>

  {/* Followers */}

  <button
    onClick={() => setFollowModal("followers")}
    className="group rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400"
  >

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/10">

      <FiUsers
        size={26}
        className="text-pink-400"
      />

    </div>

    <h2 className="text-4xl font-black text-white">

      {followersCount}

    </h2>

    <p className="mt-2 text-sm text-slate-400">

      Followers

    </p>

  </button>

  {/* Following */}

  <button
    onClick={() => setFollowModal("following")}
    className="group rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400"
  >

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10">

      <FiUser
        size={26}
        className="text-indigo-400"
      />

    </div>

    <h2 className="text-4xl font-black text-white">

      {profile.followingCount}

    </h2>

    <p className="mt-2 text-sm text-slate-400">

      Following

    </p>

  </button>

  {/* Member Since */}

  <div className="group rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400">

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10">

      <FiCalendar
        size={26}
        className="text-emerald-400"
      />

    </div>

    <h2 className="text-3xl font-black text-white">

      {new Date(profile.user.createdAt).getFullYear()}

    </h2>

    <p className="mt-2 text-sm text-slate-400">

      Member Since

    </p>

  </div>

</div>

{/* ========================= TABS ========================= */}

<div className="sticky top-20 z-20 mt-12 rounded-3xl border border-white/10 bg-slate-900/70 p-2 shadow-xl backdrop-blur-2xl">

  <div className="grid grid-cols-4 gap-2">

    <button
      onClick={() => setActiveTab("places")}
      className={`rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
        activeTab === "places"
          ? "bg-cyan-500 text-slate-950 shadow-lg"
          : "text-slate-300 hover:bg-white/5"
      }`}
    >
      🗺 Places
    </button>

    <button
      onClick={() => setActiveTab("experiences")}
      className={`rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
        activeTab === "experiences"
          ? "bg-cyan-500 text-slate-950 shadow-lg"
          : "text-slate-300 hover:bg-white/5"
      }`}
    >
      ⭐ Experiences
    </button>

    <button
      onClick={() => setActiveTab("saved")}
      className={`rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
        activeTab === "saved"
          ? "bg-cyan-500 text-slate-950 shadow-lg"
          : "text-slate-300 hover:bg-white/5"
      }`}
    >
      ❤️ Saved
    </button>

    <button
      onClick={() => setActiveTab("photos")}
      className={`rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
        activeTab === "photos"
          ? "bg-cyan-500 text-slate-950 shadow-lg"
          : "text-slate-300 hover:bg-white/5"
      }`}
    >
      📷 Photos
    </button>

  </div>

</div>

{activeTab === "places" && (
<>
{/* Places */}

<div className="mt-14">
        <h2 className="mb-6 text-3xl font-bold text-white">
          Places Shared
        </h2>

        {profile.places.length === 0 ? (
          <div className="rounded-[32px] border border-dashed border-cyan-500/20 bg-slate-900/50 p-20 text-center">

  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10">

    <FiMapPin
      size={34}
      className="text-cyan-400"
    />

  </div>

  <h2 className="mt-8 text-3xl font-bold text-white">

    No Places Yet

  </h2>

  <p className="mt-3 text-slate-400">

    Start sharing hidden gems with the community.

  </p>

</div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {profile.places.map((place) => (
              <div
  key={place._id}
  onClick={() => navigate(`/place/${place._id}`)}
  className="group cursor-pointer overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/60 shadow-xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-cyan-500/20"
>
  {/* Image */}

  <div className="relative h-64 overflow-hidden">

    <img
      src={
        place.images?.[0]?.url ||
        "https://placehold.co/800x600"
      }
      alt={place.name}
      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
    />

    {/* Gradient */}

    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

    {/* Category */}

    <span className="absolute left-4 top-4 rounded-full bg-cyan-500/90 px-4 py-1 text-xs font-bold uppercase tracking-wider text-slate-950 shadow-lg">

      {place.category}

    </span>

    {/* Budget */}

    <span className="absolute right-4 top-4 rounded-full bg-black/50 px-4 py-1 text-xs font-semibold text-white backdrop-blur-xl">

      {place.budget}

    </span>

    {/* Bottom */}

    <div className="absolute bottom-5 left-5 right-5">

      <h3 className="text-2xl font-bold text-white">

        {place.name}

      </h3>

      <div className="mt-2 flex items-center gap-2 text-sm text-slate-300">

        <FiMapPin />

        <span>

          {place.city}, {place.state}

        </span>

      </div>

    </div>

  </div>

  {/* Content */}

  <div className="p-6">

    <p className="line-clamp-3 text-sm leading-7 text-slate-300">

      {place.description}

    </p>

    {/* Footer */}

    <div className="mt-6 flex items-center justify-between">

      <div>

        <p className="text-xs uppercase tracking-wider text-slate-500">

          Average Rating

        </p>

        <div className="mt-1 flex items-center gap-2">

          <FiStar className="fill-yellow-400 text-yellow-400" />

          <span className="font-bold text-white">

            {place.averageRating
              ? place.averageRating.toFixed(1)
              : "New"}

          </span>

        </div>

      </div>

      <button
        className="rounded-xl bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
      >
        Explore →
      </button>

    </div>

  </div>

</div>
            ))}
          </div>
        )}
      </div>

</>
)}

      {activeTab === "experiences" && (
<>
{/* Experiences */}

      <div className="mt-16">
        <h2 className="mb-6 text-3xl font-bold text-white">
          Experiences Shared
        </h2>

        {profile.experiences.length === 0 ? (
          <div className="rounded-[32px] border border-dashed border-cyan-500/20 bg-slate-900/50 p-20 text-center">

  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10">

    <FiMessageSquare
      size={34}
      className="text-cyan-400"
    />

  </div>

  <h2 className="mt-8 text-3xl font-bold text-white">

    No Experiences Yet

  </h2>

  <p className="mt-3 text-slate-400">

    Reviews and stories will appear here.

  </p>

</div>
        ) : (
          <div className="grid gap-8">
            {profile.experiences.map(
              (experience) => (
                <div
  key={experience._id}
  className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/60 shadow-xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-cyan-500/20"
>

  {/* Images */}

  {experience.images?.length > 0 && (

    <div className="grid h-64 grid-cols-2 gap-1 overflow-hidden">

      {experience.images.slice(0, 4).map((image) => (

        <img
          key={image._id}
          src={image.url}
          alt=""
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

      ))}

    </div>

  )}

  <div className="p-7">

    {/* Rating */}

    <div className="mb-5 flex items-center justify-between">

      <div className="flex items-center gap-3">

        <div className="rounded-full bg-yellow-500/15 px-4 py-2">

          ⭐ {experience.rating}/5

        </div>

        <div className="rounded-full bg-cyan-500/15 px-4 py-2 text-cyan-400">

          Review

        </div>

      </div>

      <button
        onClick={() =>
          navigate(`/place/${experience.place._id}`)
        }
        className="rounded-xl bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
      >
        Visit Place
      </button>

    </div>

    {/* Title */}

    <h2 className="text-3xl font-bold text-white">

      {experience.title}

    </h2>

    {/* Place */}

    <p className="mt-2 flex items-center gap-2 text-cyan-400">

      <FiMapPin />

      {experience.place?.name}

    </p>

    {/* Story */}

    <p className="mt-6 line-clamp-4 leading-8 text-slate-300">

      {experience.story}

    </p>

    {/* Footer */}

    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">

      <div>

        <p className="text-xs uppercase tracking-widest text-slate-500">

          Budget Spent

        </p>

        <p className="mt-1 font-semibold text-white">

          {experience.budgetSpent || "Not Mentioned"}

        </p>

      </div>

      <div>

        <p className="text-xs uppercase tracking-widest text-slate-500">

          Visit Date

        </p>

        <p className="mt-1 font-semibold text-white">

          {experience.visitDate
            ? new Date(
                experience.visitDate
              ).toLocaleDateString()
            : "Unknown"}

        </p>

      </div>

    </div>

  </div>

</div>
              )
            )}
          </div>
        )}
      </div>

</>
)}

{activeTab === "saved" && (
  <div className="mt-14">
    <h2 className="mb-6 text-3xl font-bold text-white">
      Saved Places
    </h2>

    {!isOwnProfile ? (
      <div className="rounded-[32px] border border-dashed border-cyan-500/20 bg-slate-900/50 p-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10">
          <FiHeart size={34} className="text-cyan-400" />
        </div>

        <h2 className="mt-8 text-3xl font-bold text-white">
          Saved Places Are Private
        </h2>

        <p className="mt-3 text-slate-400">
          Only {profile.user.fullName} can see the
          places they've saved.
        </p>
      </div>
    ) : savedLoading ? (
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-[420px] animate-pulse rounded-[28px] bg-slate-800/70"
          />
        ))}
      </div>
    ) : savedPlaces.length === 0 ? (
      <div className="rounded-[32px] border border-dashed border-cyan-500/20 bg-slate-900/50 p-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10">
          <FiHeart size={34} className="text-cyan-400" />
        </div>

        <h2 className="mt-8 text-3xl font-bold text-white">
          Nothing Saved Yet
        </h2>

        <p className="mt-3 text-slate-400">
          Places you save will show up here for quick
          access later.
        </p>
      </div>
    ) : (
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {savedPlaces.map((place) => (
          <div
            key={place._id}
            onClick={() =>
              navigate(`/place/${place._id}`)
            }
            className="group cursor-pointer overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/60 shadow-xl backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-cyan-500/20"
          >
            {/* Image */}

            <div className="relative h-64 overflow-hidden">
              <img
                src={
                  place.images?.[0]?.url ||
                  "https://placehold.co/800x600"
                }
                alt={place.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <span className="absolute left-4 top-4 rounded-full bg-cyan-500/90 px-4 py-1 text-xs font-bold uppercase tracking-wider text-slate-950 shadow-lg">
                {place.category}
              </span>

              <button
                onClick={async (e) => {
                  e.stopPropagation();

                  try {
                    await placeService.toggleSavePlace(
                      place._id
                    );

                    setSavedPlaces((prev) =>
                      prev.filter(
                        (p) => p._id !== place._id
                      )
                    );

                    toast.success(
                      "Removed from saved places."
                    );
                  } catch (error) {
                    toast.error(
                      error.response?.data
                        ?.message ||
                        "Unable to unsave place."
                    );
                  }
                }}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-rose-400 backdrop-blur-xl transition hover:bg-black/70 hover:text-rose-300"
                title="Remove from saved"
              >
                <FaHeart size={15} />
              </button>

              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="text-2xl font-bold text-white">
                  {place.name}
                </h3>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                  <FiMapPin />

                  <span>
                    {place.city}, {place.state}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}

            <div className="p-6">
              <p className="line-clamp-3 text-sm leading-7 text-slate-300">
                {place.description}
              </p>

              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Average Rating
                  </p>

                  <div className="mt-1 flex items-center gap-2">
                    <FiStar className="fill-yellow-400 text-yellow-400" />

                    <span className="font-bold text-white">
                      {place.averageRating
                        ? place.averageRating.toFixed(1)
                        : "New"}
                    </span>
                  </div>
                </div>

                <button className="rounded-xl bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                  Explore →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
)}

{activeTab === "photos" && (
  <div className="mt-14 rounded-3xl border border-dashed border-white/10 bg-slate-900/50 p-20 text-center">
    <h2 className="text-3xl font-bold text-white">
      Photos
    </h2>

    <p className="mt-3 text-slate-400">
      Coming Soon...
    </p>
  </div>
)}

{followModal && (
  <FollowListModal
    username={profile.user.username}
    type={followModal}
    onClose={() => setFollowModal(null)}
    onFollowChange={handleModalFollowChange}
  />
)}
    </section>
  );
};

export default Profile;