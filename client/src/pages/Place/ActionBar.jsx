import {
  FiHeart,
  FiBookmark,
  FiShare2,
  FiEdit,
  FiTrash2,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { placeService } from "../../services/place.service";
import { useAuth } from "../../context/AuthContext";

const ActionBar = ({
  place,
  onPlaceUpdate,
}) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const isOwner =
  isAuthenticated &&
  place.createdBy?._id === user?.id;

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    const previous = {
      likes: place.likes,
      isLiked: place.isLiked,
    };

    onPlaceUpdate((prev) => ({
      ...prev,
      isLiked: !prev.isLiked,
      likes: prev.isLiked
        ? prev.likes - 1
        : prev.likes + 1,
    }));

    try {
      const response =
        await placeService.toggleLikePlace(place._id);

      onPlaceUpdate((prev) => ({
        ...prev,
        likes: response.data.likes,
        isLiked: response.data.isLiked,
      }));
    } catch (error) {
      onPlaceUpdate((prev) => ({
        ...prev,
        ...previous,
      }));

      toast.error(
        error.response?.data?.message ||
          "Unable to like place."
      );
    }
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    const previous = {
      saves: place.saves,
      isSaved: place.isSaved,
    };

    onPlaceUpdate((prev) => ({
      ...prev,
      isSaved: !prev.isSaved,
      saves: prev.isSaved
        ? prev.saves - 1
        : prev.saves + 1,
    }));

    try {
      const response =
        await placeService.toggleSavePlace(place._id);

      onPlaceUpdate((prev) => ({
        ...prev,
        saves: response.data.saves,
        isSaved: response.data.isSaved,
      }));
    } catch (error) {
      onPlaceUpdate((prev) => ({
        ...prev,
        ...previous,
      }));

      toast.error(
        error.response?.data?.message ||
          "Unable to save place."
      );
    }
  };

  const handleShare = async () => {
    try {
      const url = window.location.href;

      if (navigator.share) {
        await navigator.share({
          title: place.name,
          text: `Check out ${place.name} on Hiddenly!`,
          url,
        });

        return;
      }

      await navigator.clipboard.writeText(url);

      toast.success("Link copied to clipboard.");
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = () => {
    navigate(`/place/${place._id}/edit`);
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this place?"
    );

    if (!confirmed) return;

    try {
      await placeService.deletePlace(place._id);

      toast.success("Place deleted successfully.");

      navigate("/explore");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete place."
      );
    }
  };

  console.log(user);
console.log("Owner ID:", place.createdBy?._id);
console.log("isOwner:", isOwner);

  return (
    <div className="my-8 rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h3 className="text-2xl font-bold text-white">
            Love this place?
          </h3>

          <p className="mt-2 text-slate-400">
            Support local discoveries by liking,
            saving, or sharing this hidden gem.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">

          <button
            onClick={handleLike}
            className={`flex items-center gap-2 rounded-2xl px-5 py-3 font-medium transition-all duration-300 ${
              place.isLiked
                ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                : "border border-white/10 bg-white/5 text-white hover:bg-rose-500 hover:text-white"
            }`}
          >
            <FiHeart />
            {place.likes}
          </button>

          <button
            onClick={handleSave}
            className={`flex items-center gap-2 rounded-2xl px-5 py-3 font-medium transition-all duration-300 ${
              place.isSaved
                ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30"
                : "border border-white/10 bg-white/5 text-white hover:bg-cyan-500 hover:text-slate-950"
            }`}
          >
            <FiBookmark />
            {place.saves}
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-medium text-white transition-all duration-300 hover:bg-white hover:text-slate-950"
          >
            <FiShare2 />
            Share
          </button>

          {isOwner && (
            <>
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-5 py-3 font-medium text-amber-300 transition-all duration-300 hover:bg-amber-500 hover:text-white"
              >
                <FiEdit />
                Edit
              </button>

              <button
                onClick={handleDelete}
                className="flex items-center gap-2 rounded-2xl border border-red-500/40 bg-red-500/10 px-5 py-3 font-medium text-red-300 transition-all duration-300 hover:bg-red-500 hover:text-white"
              >
                <FiTrash2 />
                Delete
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default ActionBar;