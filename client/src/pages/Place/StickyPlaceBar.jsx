import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiBookmark,
  FiShare2,
  FiStar,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { placeService } from "../../services/place.service";
import { useAuth } from "../../context/AuthContext";

const StickyPlaceBar = ({ place, onPlaceUpdate }) => {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 420);
    };

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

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

  return (
    <div
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0"
      }`}
    >
      <div className="border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex min-w-0 items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100"
            >
              <FiArrowLeft />
            </button>

            <div className="min-w-0">
              <h3 className="truncate text-lg font-bold text-slate-900">
                {place.name}
              </h3>

              <div className="flex items-center gap-1.5 text-sm text-slate-500">
                <FiStar className="fill-yellow-400 text-yellow-400" />

                <span>
                  {place.averageRating ?? 0} ·{" "}
                  {place.city}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 gap-3">
            <button
              onClick={handleSave}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                place.isSaved
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
              title="Save"
            >
              <FiBookmark size={16} />
            </button>

            <button
              onClick={handleShare}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100"
              title="Share"
            >
              <FiShare2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyPlaceBar;