import { useState } from "react";
import { FiX, FiFlag } from "react-icons/fi";
import toast from "react-hot-toast";

import {
  reportService,
  REPORT_REASONS,
} from "../../services/report.service";

const ReportModal = ({
  targetType,
  targetId,
  onClose,
}) => {
  const [reason, setReason] = useState("");
  const [description, setDescription] =
    useState("");
  const [submitting, setSubmitting] =
    useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!reason) {
      toast.error("Please select a reason.");
      return;
    }

    try {
      setSubmitting(true);

      await reportService.createReport({
        targetType,
        targetId,
        reason,
        description,
      });

      toast.success(
        "Report submitted. Our team will review it shortly."
      );

      onClose();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to submit report."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/10">
              <FiFlag className="text-rose-600" />
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              Report {targetType}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Reason
          </label>

          <div className="space-y-2">
            {REPORT_REASONS.map((r) => (
              <label
                key={r}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition ${
                  reason === r
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="reason"
                  value={r}
                  checked={reason === r}
                  onChange={() => setReason(r)}
                  className="accent-blue-600"
                />

                <span className="text-slate-900">
                  {r}
                </span>
              </label>
            ))}
          </div>

          <label className="mb-2 mt-5 block text-sm font-semibold text-slate-700">
            Additional details (optional)
          </label>

          <textarea
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            maxLength={500}
            rows={3}
            placeholder="Tell us more about the issue..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-2.5 font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-rose-600 px-6 py-2.5 font-semibold text-white shadow-sm transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? "Submitting..."
                : "Submit Report"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;