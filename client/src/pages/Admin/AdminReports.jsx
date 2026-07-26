import { useEffect, useState } from "react";
import { FiCheck, FiFlag, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { adminService } from "../../services/admin.service";

const STATUS_FILTERS = [
  { value: "pending", label: "Pending" },
  { value: "reviewed", label: "Reviewed" },
  { value: "dismissed", label: "Dismissed" },
  { value: "", label: "All" },
];

const STATUS_COLORS = {
  pending: "bg-amber-50 text-amber-600",
  reviewed: "bg-green-50 text-green-600",
  dismissed: "bg-slate-100 text-slate-600",
};

const targetLink = (report) => {
  if (!report.targetId) return null;

  if (report.targetType === "Place") {
    return `/place/${report.targetId._id}`;
  }

  if (report.targetType === "Experience") {
    return `/place/${report.targetId.place}`;
  }

  return null;
};

const targetLabel = (report) => {
  if (!report.targetId) return "(deleted content)";

  return (
    report.targetId.name || report.targetId.title || "—"
  );
};

const AdminReports = () => {
  const [status, setStatus] = useState("pending");
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const fetchReports = async () => {
    try {
      setLoading(true);

      const response = await adminService.getReports(
        status
      );

      setReports(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const handleUpdateStatus = async (
    reportId,
    newStatus
  ) => {
    try {
      setBusyId(reportId);

      await adminService.updateReportStatus(
        reportId,
        newStatus
      );

      setReports((prev) =>
        prev.filter((r) => r._id !== reportId)
      );

      toast.success(`Marked as ${newStatus}.`);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update report."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-5 flex gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm w-fit">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setStatus(f.value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              status === f.value
                ? "bg-blue-600 text-white"
                : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl bg-slate-100"
            />
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
          <FiFlag
            size={32}
            className="mx-auto mb-4 text-slate-300"
          />
          <p className="text-lg font-semibold text-slate-900">
            No {status || ""} reports
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report._id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
                      {report.targetType}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_COLORS[report.status]}`}
                    >
                      {report.status}
                    </span>

                    <span className="text-xs text-slate-400">
                      {new Date(
                        report.createdAt
                      ).toLocaleString()}
                    </span>
                  </div>

                  <p className="mt-2 font-semibold text-slate-900">
                    Reason: {report.reason}
                  </p>

                  {targetLink(report) ? (
                    <Link
                      to={targetLink(report)}
                      target="_blank"
                      className="mt-1 inline-block text-sm text-blue-600 hover:underline"
                    >
                      {targetLabel(report)}
                    </Link>
                  ) : (
                    <p className="mt-1 text-sm text-slate-400">
                      {targetLabel(report)}
                    </p>
                  )}

                  {report.description && (
                    <p className="mt-2 text-sm text-slate-600">
                      "{report.description}"
                    </p>
                  )}

                  <p className="mt-2 text-xs text-slate-400">
                    Reported by @
                    {report.reporter?.username || "unknown"}
                  </p>
                </div>

                {report.status === "pending" && (
                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() =>
                        handleUpdateStatus(
                          report._id,
                          "reviewed"
                        )
                      }
                      disabled={busyId === report._id}
                      title="Mark reviewed / actioned"
                      className="flex items-center gap-1.5 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-600 transition hover:bg-green-100 disabled:opacity-50"
                    >
                      <FiCheck size={14} />
                      Review
                    </button>

                    <button
                      onClick={() =>
                        handleUpdateStatus(
                          report._id,
                          "dismissed"
                        )
                      }
                      disabled={busyId === report._id}
                      title="Dismiss"
                      className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 disabled:opacity-50"
                    >
                      <FiX size={14} />
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminReports;