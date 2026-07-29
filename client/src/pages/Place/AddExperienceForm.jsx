import { useState } from "react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { experienceService } from "../../services/experience.service";
import StarRating from "./StarRating";

const AddExperienceForm = ({ placeId, onSuccess }) => {
  const { isAuthenticated } = useAuth();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    story: "",
    rating: 5,
    budgetSpent: "",
    visitDate: "",
    mustTry: "",
    tips: "",
  });

  const [images, setImages] = useState([]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRating = (rating) => {
    setFormData((prev) => ({
      ...prev,
      rating,
    }));
  };

  const handleImages = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error("Please login first.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("place", placeId);
      data.append("title", formData.title);
      data.append("story", formData.story);
      data.append("rating", formData.rating);
      data.append("budgetSpent", formData.budgetSpent);
      data.append("visitDate", formData.visitDate);

      data.append(
        "mustTry",
        JSON.stringify(
          formData.mustTry
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        )
      );

      data.append(
        "tips",
        JSON.stringify(
          formData.tips
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        )
      );

      images.forEach((image) => {
        data.append("images", image);
      });

      const response =
        await experienceService.createExperience(data);

      toast.success("Experience shared successfully!");

      showGamificationToast(response.gamification);

      setFormData({
        title: "",
        story: "",
        rating: 5,
        budgetSpent: "",
        visitDate: "",
        mustTry: "",
        tips: "",
      });

      setImages([]);

      if (typeof onSuccess === "function") {
  await onSuccess();
}
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to share experience."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-3xl font-bold text-slate-900">
        Share Your Experience
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <input
          name="title"
          placeholder="Experience title"
          value={formData.title}
          onChange={handleChange}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none focus:border-blue-500"
          required
        />

        <textarea
          rows={6}
          name="story"
          placeholder="Tell everyone about your experience..."
          value={formData.story}
          onChange={handleChange}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none focus:border-blue-500"
          required
        />

        {/* ⭐ Rating */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-700">
            Rating
          </label>

          <StarRating
            rating={formData.rating}
            onChange={handleRating}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <input
            type="number"
            name="budgetSpent"
            placeholder="Budget Spent (₹)"
            value={formData.budgetSpent}
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none focus:border-blue-500"
          />

          <input
            type="date"
            name="visitDate"
            value={formData.visitDate}
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none focus:border-blue-500"
          />
        </div>

        <input
          name="mustTry"
          placeholder="Must Try (comma separated)"
          value={formData.mustTry}
          onChange={handleChange}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none focus:border-blue-500"
        />

        <input
          name="tips"
          placeholder="Tips (comma separated)"
          value={formData.tips}
          onChange={handleChange}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900 outline-none focus:border-blue-500"
        />

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImages}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-slate-900"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-blue-600 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading
            ? "Publishing..."
            : "Publish Experience"}
        </button>
      </form>
    </section>
  );
};

export default AddExperienceForm;