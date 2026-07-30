import CommentSection from "./CommentSection";
import { useState, memo } from "react";
import {
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiFlag,
  FiHeart,
  FiMoreVertical,
  FiStar,
  FiTrash2,
  FiUser,
  FiX,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { experienceService } from "../../services/experience.service";
import EditExperienceModal from "./EditExperienceModal";
import UserHoverCard from "../../components/common/UserHoverCard";
import ReportModal from "../../components/common/ReportModal";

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

  const [showReportModal, setShowReportModal] =
    useState(false);

  const [deleting, setDeleting] =
    useState(false);

  const [lightboxIndex, setLightboxIndex] =
    useState(null);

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
  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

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
    <div className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
      <FiUser />
    </div>
  )}
</UserHoverCard>

        <div>

          <UserHoverCard
  username={experience.user?.username}
>
  <h3 className="cursor-pointer text-lg font-semibold text-slate-900 transition hover:text-blue-600">
    {experience.user?.fullName}
  </h3>
</UserHoverCard>

          <UserHoverCard
  username={experience.user?.username}
>
  <p className="cursor-pointer text-sm text-slate-500 transition hover:text-blue-600">
    @{experience.user?.username}
  </p>
</UserHoverCard>

        </div>

      </div>

      <div className="flex items-center gap-3">

        <div className="flex items-center gap-1 rounded-xl bg-amber-50 px-3 py-2 text-amber-600">
          <FiStar />
          {experience.rating}/5
        </div>

        {isAuthenticated && (
          <div className="relative">

            <button
              onClick={() =>
                setShowMenu(!showMenu)
              }
              className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
            >
              <FiMoreVertical size={18} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-12 z-20 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

                {isOwner ? (
                  <>
                    <button
                      onClick={() => {
                        setShowMenu(false);
                        setShowEditModal(true);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-blue-600 transition hover:bg-blue-50"
                    >
                      <FiEdit2 />
                      Edit Experience
                    </button>

                    <button
                      onClick={handleDelete}
                      disabled={deleting}
                      className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-3 text-left text-red-600 transition hover:bg-red-50"
                    >
                      <FiTrash2 />

                      {deleting
                        ? "Deleting..."
                        : "Delete Experience"}

                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      setShowReportModal(true);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-rose-600 transition hover:bg-rose-50"
                  >
                    <FiFlag />
                    Report Experience
                  </button>
                )}

              </div>
            )}

          </div>
        )}

      </div>

    </div>

    {/* Title */}

    <h2 className="mt-6 text-2xl font-bold text-slate-900">
      {experience.title}
    </h2>

    {/* Story */}

    <p className="mt-4 leading-8 text-slate-600">
      {experience.story}
    </p>

    {/* Images */}

    {experience.images?.length > 0 && (
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">

        {experience.images.map((image, index) => (
          <button
            key={index}
            onClick={() => setLightboxIndex(index)}
            className="group relative overflow-hidden rounded-2xl"
          >
            <img
              src={image.url}
              alt={`Experience ${index + 1}`}
              className="h-56 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
            />

            <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
          </button>
        ))}

      </div>
    )}
        {/* Must Try */}

    {experience.mustTry?.length > 0 && (
      <div className="mt-6">

        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
          Must Try
        </h4>

        <div className="flex flex-wrap gap-2">

          {experience.mustTry.map((item, index) => (
            <span
              key={index}
              className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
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

        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
          Tips
        </h4>

        <ul className="space-y-2">

          {experience.tips.map((tip, index) => (
            <li
              key={index}
              className="rounded-xl bg-slate-50 p-3 text-slate-600"
            >
              💡 {tip}
            </li>
          ))}

        </ul>

      </div>
    )}
{/* Footer */}

<div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">

  <div className="space-y-1 text-sm">

    <div className="flex items-center gap-2 text-slate-500">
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
        ? "bg-rose-50 text-rose-600"
        : "bg-slate-50 text-slate-500 hover:bg-slate-100"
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

{showReportModal && (
  <ReportModal
    targetType="Experience"
    targetId={experience._id}
    onClose={() => setShowReportModal(false)}
  />
)}

{lightboxIndex !== null &&
  experience.images?.[lightboxIndex] && (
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

      {lightboxIndex < experience.images.length - 1 && (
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

      <img
        src={experience.images[lightboxIndex].url}
        alt={`Experience ${lightboxIndex + 1}`}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] max-w-4xl rounded-2xl object-contain shadow-2xl"
      />

      <div
        className="absolute bottom-6 rounded-full bg-black/50 px-4 py-1.5 text-sm text-white backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {lightboxIndex + 1} / {experience.images.length}
      </div>
    </div>
  )}
    </>
  );
};

export default memo(ExperienceCard);