import {
  FiHeart,
  FiBookmark,
  FiShare2,
} from "react-icons/fi";
import toast from "react-hot-toast";

import { placeService } from "../../services/place.service";
import { useAuth } from "../../context/AuthContext";

const ActionBar = ({
  place,
  onPlaceUpdate,
}) => {
  const { isAuthenticated } = useAuth();

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    try {
      const response =
        await placeService.toggleLikePlace(
          place._id
        );

      onPlaceUpdate((prev) => ({
        ...prev,
        likes: response.data.likes,
        isLiked: response.data.isLiked,
      }));

      toast.success(
        response.data.isLiked
          ? "Place liked ❤️"
          : "Like removed"
      );
    } catch (error) {
      console.error(error);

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

    try {
      const response =
        await placeService.toggleSavePlace(
          place._id
        );

      onPlaceUpdate((prev) => ({
        ...prev,
        saves: response.data.saves,
        isSaved: response.data.isSaved,
      }));

      toast.success(
        response.data.isSaved
          ? "Place saved ❤️"
          : "Removed from saved places"
      );
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to save place."
      );
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: place.name,
          text: place.description,
          url: window.location.href,
        });

        return;
      }

      await navigator.clipboard.writeText(
        window.location.href
      );

      toast.success("Link copied");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="my-8 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Enjoying this place?
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Like, save or share this hidden gem.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 rounded-2xl border border-white/10 px-5 py-3 transition ${
              place.isLiked
                ? "bg-rose-500 text-white"
                : "bg-white/5 text-white hover:bg-rose-500"
            }`}
          >
            <FiHeart />
            {place.likes}
          </button>

          <button
            onClick={handleSave}
            className={`flex items-center gap-2 rounded-2xl border border-white/10 px-5 py-3 transition ${
              place.isSaved
                ? "bg-cyan-500 text-slate-950"
                : "bg-white/5 text-white hover:bg-cyan-500 hover:text-slate-950"
            }`}
          >
            <FiBookmark />

            {place.isSaved
              ? `Saved (${place.saves})`
              : `Save (${place.saves})`}
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-white transition hover:bg-white hover:text-slate-950"
          >
            <FiShare2 />
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActionBar;