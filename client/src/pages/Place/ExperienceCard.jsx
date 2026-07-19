import CommentSection from "./CommentSection";
import { useState } from "react";
import {
  FiCalendar,
  FiEdit2,
  FiHeart,
  FiMoreVertical,
  FiStar,
  FiTrash2,
  FiUser,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { experienceService } from "../../services/experience.service";
import EditExperienceModal from "./EditExperienceModal";
import UserHoverCard from "../../components/common/UserHoverCard";

const ExperienceCard = ({
  experience,
  onDelete,
  onUpdate,
}) => {
  const { user, isAuthenticated } = useAuth();

  const [showMenu, setShowMenu] =
    useState(false);

  const [showEditModal, setShowEditModal] =
    useState(false);

  const [deleting, setDeleting] =
    useState(false);

  const [liking, setLiking] =
    useState(false);

  const [likes, setLikes] = useState(
    experience.likedBy?.length || 0
  );

  const [isLiked, setIsLiked] = useState(
  experience.likedBy?.some(
    (id) => id.toString() === user?.id
  ) || false
);

  const isOwner =
    user?.id === experience.user?._id;

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Delete this experience?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      await experienceService.deleteExperience(
        experience._id
      );

      toast.success(
        "Experience deleted successfully."
      );

      onDelete(experience._id);
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "Failed to delete experience."
      );
    } finally {
      setDeleting(false);
      setShowMenu(false);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    if (liking) return;

    try {
      setLiking(true);

      const response =
        await experienceService.toggleLike(
          experience._id
        );

      setLikes(response.data.likes);
      setIsLiked(response.data.isLiked);
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "Unable to like experience."
      );
    } finally {
      setLiking(false);
    }
  };

  const getRelativeTime = (date) => {
    if (!date) return "";

    const now = new Date();
    const past = new Date(date);

    const seconds = Math.floor(
      (now - past) / 1000
    );

    if (seconds < 60) return "Just now";

    const minutes = Math.floor(seconds / 60);

    if (minutes < 60)
      return `${minutes} min${
        minutes > 1 ? "s" : ""
      } ago`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24)
      return `${hours} hour${
        hours > 1 ? "s" : ""
      } ago`;

    const days = Math.floor(hours / 24);

    if (days === 1) return "Yesterday";

    if (days < 7)
      return `${days} day${
        days > 1 ? "s" : ""
      } ago`;

    const weeks = Math.floor(days / 7);

    if (weeks < 5)
      return `${weeks} week${
        weeks > 1 ? "s" : ""
      } ago`;

    const months = Math.floor(days / 30);

    if (months < 12)
      return `${months} month${
        months > 1 ? "s" : ""
      } ago`;

    const years = Math.floor(days / 365);

    return `${years} year${
      years > 1 ? "s" : ""
    } ago`;
  };

  return ( <>
  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

    {/* Header */}

    <div className="flex items-start justify-between gap-4">

      <div className="flex items-center gap-4">

        <UserHoverCard
  username={experience.user?.username}
>
  {experience.user?.avatar ? (
    <img
      src={experience.user.avatar}
      alt={experience.user.fullName}
      className="h-14 w-14 cursor-pointer rounded-full object-cover"
    />
  ) : (
    <div className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-cyan-500 text-xl font-bold text-slate-950">
      <FiUser />
    </div>
  )}
</UserHoverCard>

        <div>

          <UserHoverCard
  username={experience.user?.username}
>
  <h3 className="cursor-pointer text-lg font-semibold text-white transition hover:text-cyan-400">
    {experience.user?.fullName}
  </h3>
</UserHoverCard>

          <UserHoverCard
  username={experience.user?.username}
>
  <p className="cursor-pointer text-sm text-slate-400 transition hover:text-cyan-400">
    @{experience.user?.username}
  </p>
</UserHoverCard>

        </div>

      </div>

      <div className="flex items-center gap-3">

        <div className="flex items-center gap-1 rounded-xl bg-yellow-500/20 px-3 py-2 text-yellow-400">
          <FiStar />
          {experience.rating}/5
        </div>

        {isOwner && (
          <div className="relative">

            <button
              onClick={() =>
                setShowMenu(!showMenu)
              }
              className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10"
            >
              <FiMoreVertical size={18} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-12 z-20 w-52 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl">

                <button
                  onClick={() => {
                    setShowMenu(false);
                    setShowEditModal(true);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-cyan-400 transition hover:bg-cyan-500/10"
                >
                  <FiEdit2 />
                  Edit Experience
                </button>

                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex w-full items-center gap-3 border-t border-white/10 px-4 py-3 text-left text-red-400 transition hover:bg-red-500/10"
                >
                  <FiTrash2 />

                  {deleting
                    ? "Deleting..."
                    : "Delete Experience"}

                </button>

              </div>
            )}

          </div>
        )}

      </div>

    </div>

    {/* Title */}

    <h2 className="mt-6 text-2xl font-bold text-white">
      {experience.title}
    </h2>

    {/* Story */}

    <p className="mt-4 leading-8 text-slate-300">
      {experience.story}
    </p>

    {/* Images */}

    {experience.images?.length > 0 && (
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">

        {experience.images.map((image, index) => (
          <img
            key={index}
            src={image.url}
            alt={`Experience ${index + 1}`}
            className="h-56 w-full rounded-2xl object-cover transition duration-300 hover:scale-[1.02]"
          />
        ))}

      </div>
    )}
        {/* Must Try */}

    {experience.mustTry?.length > 0 && (
      <div className="mt-6">

        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-400">
          Must Try
        </h4>

        <div className="flex flex-wrap gap-2">

          {experience.mustTry.map((item, index) => (
            <span
              key={index}
              className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950"
            >
              {item}
            </span>
          ))}

        </div>

      </div>
    )}

    {/* Tips */}

    {experience.tips?.length > 0 && (
      <div className="mt-6">

        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-400">
          Tips
        </h4>

        <ul className="space-y-2">

          {experience.tips.map((tip, index) => (
            <li
              key={index}
              className="rounded-xl bg-slate-900/60 p-3 text-slate-300"
            >
              💡 {tip}
            </li>
          ))}

        </ul>

      </div>
    )}
{/* Footer */}

<div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">

  <div className="space-y-1 text-sm">

    <div className="flex items-center gap-2 text-slate-400">
      <FiCalendar />

      <span>
        Visited{" "}
        {experience.visitDate
          ? new Date(
              experience.visitDate
            ).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "Unknown"}
      </span>
    </div>

    <p className="text-xs text-slate-500">
      Posted {getRelativeTime(experience.createdAt)}
    </p>

  </div>

  <button
    onClick={handleLike}
    disabled={liking}
    className={`flex items-center gap-2 rounded-xl px-4 py-2 transition ${
      isLiked
        ? "bg-rose-500/20 text-rose-400"
        : "bg-white/5 text-slate-400 hover:bg-white/10"
    }`}
  >
    {isLiked ? (
      <FaHeart className="text-lg" />
    ) : (
      <FiHeart className="text-lg" />
    )}

    <span>{likes}</span>
  </button>

</div>

<CommentSection
  experienceId={experience._id}
/>

</div>

<EditExperienceModal
  open={showEditModal}
  experience={experience}
  onClose={() => setShowEditModal(false)}
  onSuccess={(updatedExperience) => {
    setShowEditModal(false);

    setLikes(updatedExperience.likedBy?.length || 0);

    setIsLiked(
      updatedExperience.likedBy?.some(
        (id) => id.toString() === user?.id
      ) || false
    );

    if (onUpdate) {
      onUpdate(updatedExperience);
    }
  }}
/>
    </>
  );
};

export default ExperienceCard;