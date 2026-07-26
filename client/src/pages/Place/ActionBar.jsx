import {
  FiHeart,
  FiBookmark,
  FiShare2,
  FiEdit,
  FiTrash2,
  FiFlag,
  FiFolder,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

import { placeService } from "../../services/place.service";
import { useAuth } from "../../context/AuthContext";
import ReportModal from "../../components/common/ReportModal";
import AddToCollectionModal from "../../components/common/AddToCollectionModal";

const ActionBar = ({
  place,
  onPlaceUpdate,
}) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [showReportModal, setShowReportModal] =
    useState(false);

  const [showCollectionModal, setShowCollectionModal] =
    useState(false);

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

  const handleReport = () => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    setShowReportModal(true);
  };

  const handleAddToCollection = () => {
    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    setShowCollectionModal(true);
  };

  return (
    <div className="my-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h3 className="text-2xl font-bold text-slate-900">
            Love this place?
          </h3>

          <p className="mt-2 text-slate-500">
            Support local discoveries by liking,
            saving, or sharing this hidden gem.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">

          <button
            onClick={handleLike}
            className={`flex items-center gap-2 rounded-2xl px-5 py-3 font-medium transition-all duration-300 ${
              place.isLiked
                ? "bg-rose-500 text-white shadow-lg shadow-rose-200"
                : "border border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
            }`}
          >
            <FiHeart />
            {place.likes}
          </button>

          <button
            onClick={handleSave}
            className={`flex items-center gap-2 rounded-2xl px-5 py-3 font-medium transition-all duration-300 ${
              place.isSaved
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <FiBookmark />
            {place.saves}
          </button>

          <button
            onClick={handleAddToCollection}
            className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
          >
            <FiFolder />
            Add to Collection
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 transition-all duration-300 hover:bg-slate-900 hover:text-white"
          >
            <FiShare2 />
            Share
          </button>

          {!isOwner && (
            <button
              onClick={handleReport}
              className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 font-medium text-slate-600 transition-all duration-300 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
            >
              <FiFlag />
              Report
            </button>
          )}

          {isOwner && (
            <>
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 font-medium text-amber-700 transition-all duration-300 hover:bg-amber-500 hover:text-white"
              >
                <FiEdit />
                Edit
              </button>

              <button
                onClick={handleDelete}
                className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 font-medium text-red-700 transition-all duration-300 hover:bg-red-500 hover:text-white"
              >
                <FiTrash2 />
                Delete
              </button>
            </>
          )}

        </div>
      </div>

      {showReportModal && (
        <ReportModal
          targetType="Place"
          targetId={place._id}
          onClose={() => setShowReportModal(false)}
        />
      )}

      {showCollectionModal && (
        <AddToCollectionModal
          placeId={place._id}
          onClose={() => setShowCollectionModal(false)}
        />
      )}
    </div>
  );
};

export default ActionBar;