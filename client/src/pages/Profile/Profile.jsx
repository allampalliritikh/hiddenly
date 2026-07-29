import {
  useEffect,
  useState,
  useCallback,
  useMemo,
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
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiImage,
  FiZap,
  FiAward,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import toast from "react-hot-toast";

import { userService } from "../../services/user.service";
import {
  getXpProgress,
  getLevelTitle,
  BADGE_LABELS,
} from "../../services/gamification.service";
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

  const photos = useMemo(() => {
    if (!profile) return [];

    const fromPlaces = (
      profile.places || []
    ).flatMap((place) =>
      (place.images || []).map((img) => ({
        url: img.url,
        placeId: place._id,
        caption: place.name,
        createdAt: place.createdAt,
      }))
    );

    const fromExperiences = (
      profile.experiences || []
    ).flatMap((exp) =>
      (exp.images || []).map((img) => ({
        url: img.url,
        placeId: exp.place?._id,
        caption: exp.place?.name,
        createdAt: exp.createdAt,
      }))
    );

    return [...fromPlaces, ...fromExperiences]
      .filter((p) => p.url)
      .sort(
        (a, b) =>
          new Date(b.createdAt) -
          new Date(a.createdAt)
      );
  }, [profile]);

  const [lightboxIndex, setLightboxIndex] =
    useState(null);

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

      <div className="h-72 rounded-[32px] bg-slate-100" />

      <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-5">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="h-36 rounded-3xl bg-slate-100"
          />
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-[420px] rounded-[28px] bg-slate-100"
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

      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl shadow-slate-200/60">

  {/* Cover */}
  <div className="relative h-72 overflow-hidden">

    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600" />

    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600')] bg-cover bg-center opacity-20" />

    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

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
              className="h-40 w-40 rounded-full border-[6px] border-white object-cover shadow-[0_15px_45px_rgba(0,0,0,.15)]"
            />
          ) : (
            <div className="flex h-40 w-40 items-center justify-center rounded-full border-[6px] border-white bg-blue-50">
              <FiUser
                size={72}
                className="text-blue-600"
              />
            </div>
          )}

          <div className="absolute bottom-3 right-3 h-6 w-6 rounded-full border-4 border-white bg-green-400" />

        </div>

        <div className="mt-6 text-center lg:ml-8 lg:mt-0 lg:text-left">

          <h1 className="text-5xl font-black tracking-tight text-slate-900">

            {profile.user.fullName}

          </h1>

          <p className="mt-2 text-xl text-blue-600">

            @{profile.user.username}

          </p>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 lg:mx-0">

            Discovering underrated cafés, hidden viewpoints,
            authentic street food, and unforgettable local
            experiences across India.

          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500 lg:justify-start">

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
  className="flex items-center gap-2 rounded-2xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:scale-105"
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
                ? "border border-blue-500 text-blue-600 hover:bg-blue-50"
                : "bg-blue-600 text-white shadow-sm hover:bg-blue-700"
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
          className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600"
        >
          <FiShare2 />

          Share

        </button>

      </div>

    </div>

  </div>

</div>

{/* ========================= STATS ========================= */}

<div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-6">

  {/* Places */}

  <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">

      <FiMapPin
        size={26}
        className="text-blue-600"
      />

    </div>

    <h2 className="text-4xl font-black text-slate-900">

      {profile.totalPlaces}

    </h2>

    <p className="mt-2 text-sm text-slate-500">

      Places Shared

    </p>

  </div>

  {/* Level */}

  <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">

      <FiZap
        size={26}
        className="text-violet-500"
      />

    </div>

    <h2 className="text-4xl font-black text-slate-900">

      {profile.user.level || 1}

    </h2>

    <p className="mt-2 text-sm text-slate-500">

      {getLevelTitle(profile.user.level || 1)} ·{" "}
      {profile.user.xp || 0} XP

    </p>

  </div>

  {/* Experiences */}

  <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/10">

      <FiMessageSquare
        size={26}
        className="text-yellow-400"
      />

    </div>

    <h2 className="text-4xl font-black text-slate-900">

      {profile.totalExperiences}

    </h2>

    <p className="mt-2 text-sm text-slate-500">

      Experiences

    </p>

  </div>

  {/* Followers */}

  <button
    onClick={() => setFollowModal("followers")}
    className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
  >

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/10">

      <FiUsers
        size={26}
        className="text-pink-400"
      />

    </div>

    <h2 className="text-4xl font-black text-slate-900">

      {followersCount}

    </h2>

    <p className="mt-2 text-sm text-slate-500">

      Followers

    </p>

  </button>

  {/* Following */}

  <button
    onClick={() => setFollowModal("following")}
    className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
  >

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10">

      <FiUser
        size={26}
        className="text-indigo-400"
      />

    </div>

    <h2 className="text-4xl font-black text-slate-900">

      {profile.followingCount}

    </h2>

    <p className="mt-2 text-sm text-slate-500">

      Following

    </p>

  </button>

  {/* Member Since */}

  <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">

    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10">

      <FiCalendar
        size={26}
        className="text-emerald-400"
      />

    </div>

    <h2 className="text-3xl font-black text-slate-900">

      {new Date(profile.user.createdAt).getFullYear()}

    </h2>

    <p className="mt-2 text-sm text-slate-500">

      Member Since

    </p>

  </div>

</div>

{/* ========================= XP PROGRESS & BADGES ========================= */}

<div className="mt-6 grid gap-5 lg:grid-cols-3">

  {/* XP Progress */}

  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-1">

    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold text-slate-700">
        Level {profile.user.level || 1} Progress
      </p>

      <p className="text-xs text-slate-400">
        {getXpProgress(profile.user.xp || 0).xpToNextLevel}{" "}
        XP to next level
      </p>
    </div>

    <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
      <div
        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-500"
        style={{
          width: `${
            getXpProgress(profile.user.xp || 0).percent
          }%`,
        }}
      />
    </div>
  </div>

  {/* Badges */}

  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

    <p className="mb-4 text-sm font-semibold text-slate-700">
      Badges
      {profile.user.badges?.length > 0 &&
        ` (${profile.user.badges.length})`}
    </p>

    {profile.user.badges?.length > 0 ? (
      <div className="flex flex-wrap gap-3">
        {profile.user.badges.map((badgeKey) => {
          const badge = BADGE_LABELS[badgeKey];

          if (!badge) return null;

          return (
            <div
              key={badgeKey}
              title={badge.label}
              className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700"
            >
              <span>{badge.emoji}</span>
              {badge.label}
            </div>
          );
        })}
      </div>
    ) : (
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <FiAward size={16} />
        No badges earned yet — start exploring!
      </div>
    )}
  </div>

</div>

{/* ========================= TABS ========================= */}

<div className="sticky top-20 z-20 mt-12 rounded-3xl border border-slate-200 bg-white p-2 shadow-lg">

  <div className="grid grid-cols-4 gap-2">

    <button
      onClick={() => setActiveTab("places")}
      className={`rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
        activeTab === "places"
          ? "bg-blue-600 text-white shadow-md shadow-blue-200"
          : "text-slate-500 hover:bg-slate-100"
      }`}
    >
      🗺 Places
    </button>

    <button
      onClick={() => setActiveTab("experiences")}
      className={`rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
        activeTab === "experiences"
          ? "bg-blue-600 text-white shadow-md shadow-blue-200"
          : "text-slate-500 hover:bg-slate-100"
      }`}
    >
      ⭐ Experiences
    </button>

    <button
      onClick={() => setActiveTab("saved")}
      className={`rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
        activeTab === "saved"
          ? "bg-blue-600 text-white shadow-md shadow-blue-200"
          : "text-slate-500 hover:bg-slate-100"
      }`}
    >
      ❤️ Saved
    </button>

    <button
      onClick={() => setActiveTab("photos")}
      className={`rounded-2xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
        activeTab === "photos"
          ? "bg-blue-600 text-white shadow-md shadow-blue-200"
          : "text-slate-500 hover:bg-slate-100"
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
        <h2 className="mb-6 text-3xl font-bold text-slate-900">
          Places Shared
        </h2>

        {profile.places.length === 0 ? (
          <div className="rounded-[32px] border border-dashed border-blue-200 bg-white p-20 text-center shadow-sm">

  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">

    <FiMapPin
      size={34}
      className="text-blue-600"
    />

  </div>

  <h2 className="mt-8 text-3xl font-bold text-slate-900">

    No Places Yet

  </h2>

  <p className="mt-3 text-slate-500">

    Start sharing hidden gems with the community.

  </p>

</div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {profile.places.map((place) => (
              <div
  key={place._id}
  onClick={() => navigate(`/place/${place._id}`)}
  className="group cursor-pointer overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100"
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

    <span className="absolute left-4 top-4 rounded-full bg-blue-600/90 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">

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

      <div className="mt-2 flex items-center gap-2 text-sm text-slate-200">

        <FiMapPin />

        <span>

          {place.city}, {place.state}

        </span>

      </div>

    </div>

  </div>

  {/* Content */}

  <div className="p-6">

    <p className="line-clamp-3 text-sm leading-7 text-slate-600">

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

          <span className="font-bold text-slate-900">

            {place.averageRating
              ? place.averageRating.toFixed(1)
              : "New"}

          </span>

        </div>

      </div>

      <button
        className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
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
        <h2 className="mb-6 text-3xl font-bold text-slate-900">
          Experiences Shared
        </h2>

        {profile.experiences.length === 0 ? (
          <div className="rounded-[32px] border border-dashed border-blue-200 bg-white p-20 text-center shadow-sm">

  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">

    <FiMessageSquare
      size={34}
      className="text-blue-600"
    />

  </div>

  <h2 className="mt-8 text-3xl font-bold text-slate-900">

    No Experiences Yet

  </h2>

  <p className="mt-3 text-slate-500">

    Reviews and stories will appear here.

  </p>

</div>
        ) : (
          <div className="grid gap-8">
            {profile.experiences.map(
              (experience) => (
                <div
  key={experience._id}
  className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100"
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

        <div className="rounded-full bg-blue-50 px-4 py-2 text-blue-600">

          Review

        </div>

      </div>

      <button
        onClick={() =>
          navigate(`/place/${experience.place._id}`)
        }
        className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
      >
        Visit Place
      </button>

    </div>

    {/* Title */}

    <h2 className="text-3xl font-bold text-slate-900">

      {experience.title}

    </h2>

    {/* Place */}

    <p className="mt-2 flex items-center gap-2 text-blue-600">

      <FiMapPin />

      {experience.place?.name}

    </p>

    {/* Story */}

    <p className="mt-6 line-clamp-4 leading-8 text-slate-600">

      {experience.story}

    </p>

    {/* Footer */}

    <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">

      <div>

        <p className="text-xs uppercase tracking-widest text-slate-500">

          Budget Spent

        </p>

        <p className="mt-1 font-semibold text-slate-900">

          {experience.budgetSpent || "Not Mentioned"}

        </p>

      </div>

      <div>

        <p className="text-xs uppercase tracking-widest text-slate-500">

          Visit Date

        </p>

        <p className="mt-1 font-semibold text-slate-900">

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
    <h2 className="mb-6 text-3xl font-bold text-slate-900">
      Saved Places
    </h2>

    {!isOwnProfile ? (
      <div className="rounded-[32px] border border-dashed border-blue-200 bg-white p-20 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
          <FiHeart size={34} className="text-blue-600" />
        </div>

        <h2 className="mt-8 text-3xl font-bold text-slate-900">
          Saved Places Are Private
        </h2>

        <p className="mt-3 text-slate-500">
          Only {profile.user.fullName} can see the
          places they've saved.
        </p>
      </div>
    ) : savedLoading ? (
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-[420px] animate-pulse rounded-[28px] bg-slate-100"
          />
        ))}
      </div>
    ) : savedPlaces.length === 0 ? (
      <div className="rounded-[32px] border border-dashed border-blue-200 bg-white p-20 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
          <FiHeart size={34} className="text-blue-600" />
        </div>

        <h2 className="mt-8 text-3xl font-bold text-slate-900">
          Nothing Saved Yet
        </h2>

        <p className="mt-3 text-slate-500">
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
            className="group cursor-pointer overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100"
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

              <span className="absolute left-4 top-4 rounded-full bg-blue-600/90 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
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

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-200">
                  <FiMapPin />

                  <span>
                    {place.city}, {place.state}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}

            <div className="p-6">
              <p className="line-clamp-3 text-sm leading-7 text-slate-600">
                {place.description}
              </p>

              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Average Rating
                  </p>

                  <div className="mt-1 flex items-center gap-2">
                    <FiStar className="fill-yellow-400 text-yellow-400" />

                    <span className="font-bold text-slate-900">
                      {place.averageRating
                        ? place.averageRating.toFixed(1)
                        : "New"}
                    </span>
                  </div>
                </div>

                <button className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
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
  <div className="mt-14">
    <h2 className="mb-6 text-3xl font-bold text-slate-900">
      Photos
    </h2>

    {photos.length === 0 ? (
      <div className="rounded-[32px] border border-dashed border-blue-200 bg-white p-20 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
          <FiImage
            size={34}
            className="text-blue-600"
          />
        </div>

        <h2 className="mt-8 text-3xl font-bold text-slate-900">
          No Photos Yet
        </h2>

        <p className="mt-3 text-slate-500">
          Photos from places and experiences
          {isOwnProfile
            ? " you post"
            : ` ${profile.user.fullName} posts`}{" "}
          will show up here.
        </p>
      </div>
    ) : (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {photos.map((photo, i) => (
          <button
            key={`${photo.url}-${i}`}
            onClick={() => setLightboxIndex(i)}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
          >
            <img
              src={photo.url}
              alt={photo.caption || "Photo"}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
          </button>
        ))}
      </div>
    )}
  </div>
)}

{lightboxIndex !== null && photos[lightboxIndex] && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
    onClick={() => setLightboxIndex(null)}
  >
    <button
      onClick={() => setLightboxIndex(null)}
      className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
    >
      <FiX size={20} />
    </button>

    {lightboxIndex > 0 && (
      <button
        onClick={(e) => {
          e.stopPropagation();
          setLightboxIndex((i) => i - 1);
        }}
        className="absolute left-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <FiChevronLeft size={22} />
      </button>
    )}

    {lightboxIndex < photos.length - 1 && (
      <button
        onClick={(e) => {
          e.stopPropagation();
          setLightboxIndex((i) => i + 1);
        }}
        className="absolute right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <FiChevronRight size={22} />
      </button>
    )}

    <div
      className="flex max-h-[85vh] max-w-4xl flex-col items-center gap-4"
      onClick={(e) => e.stopPropagation()}
    >
      <img
        src={photos[lightboxIndex].url}
        alt={photos[lightboxIndex].caption || "Photo"}
        className="max-h-[75vh] rounded-2xl object-contain shadow-2xl"
      />

      {photos[lightboxIndex].caption && (
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/80 px-6 py-3">
          <p className="font-semibold text-white">
            {photos[lightboxIndex].caption}
          </p>

          {photos[lightboxIndex].placeId && (
            <button
              onClick={() => {
                setLightboxIndex(null);
                navigate(
                  `/place/${photos[lightboxIndex].placeId}`
                );
              }}
              className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View Place
            </button>
          )}
        </div>
      )}
    </div>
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