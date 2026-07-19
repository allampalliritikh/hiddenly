import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { experienceService } from "../../services/experience.service";
import StarRating from "./StarRating";

const EditExperienceModal = ({
  open,
  experience,
  onClose,
  onSuccess,
}) => {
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

  useEffect(() => {
    if (!experience) return;

    setFormData({
      title: experience.title || "",
      story: experience.story || "",
      rating: experience.rating || 5,
      budgetSpent: experience.budgetSpent || "",
      visitDate: experience.visitDate
        ? experience.visitDate.split("T")[0]
        : "",
      mustTry: experience.mustTry?.join(", ") || "",
      tips: experience.tips?.join(", ") || "",
    });
  }, [experience]);

  if (!open) return null;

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

    try {
      setLoading(true);

      const data = new FormData();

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
        await experienceService.updateExperience(
          experience._id,
          data
        );

        console.log("UPDATE RESPONSE:", response);

      toast.success("Experience updated successfully!");

      onSuccess(response.data);
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to update experience."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-slate-950 p-8">

        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white">
            Edit Experience
          </h2>

          <button
            onClick={onClose}
            className="text-3xl text-slate-400 hover:text-white"
          >
            ×
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <input
            name="title"
            placeholder="Experience title"
            value={formData.title}
            onChange={handleChange}
            className="w-full rounded-2xl bg-slate-900/60 p-4 text-white outline-none"
            required
          />

          <textarea
            rows={6}
            name="story"
            placeholder="Tell everyone about your experience..."
            value={formData.story}
            onChange={handleChange}
            className="w-full rounded-2xl bg-slate-900/60 p-4 text-white outline-none"
            required
          />

          <div>
            <label className="mb-3 block text-sm font-semibold text-slate-300">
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
              className="rounded-2xl bg-slate-900/60 p-4 text-white outline-none"
            />

            <input
              type="date"
              name="visitDate"
              value={formData.visitDate}
              onChange={handleChange}
              className="rounded-2xl bg-slate-900/60 p-4 text-white outline-none"
            />
          </div>

          <input
            name="mustTry"
            placeholder="Must Try (comma separated)"
            value={formData.mustTry}
            onChange={handleChange}
            className="w-full rounded-2xl bg-slate-900/60 p-4 text-white outline-none"
          />

          <input
            name="tips"
            placeholder="Tips (comma separated)"
            value={formData.tips}
            onChange={handleChange}
            className="w-full rounded-2xl bg-slate-900/60 p-4 text-white outline-none"
          />

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImages}
            className="w-full rounded-2xl bg-slate-900/60 p-4 text-white"
          />

          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-white/10 px-6 py-3 text-white transition hover:bg-white/10"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-2xl bg-cyan-500 px-8 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditExperienceModal;