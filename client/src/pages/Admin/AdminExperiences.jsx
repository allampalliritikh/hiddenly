import { useEffect, useState } from "react";
import { FiMessageSquare, FiSearch, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

import { adminService } from "../../services/admin.service";

const AdminExperiences = () => {
  const [experiences, setExperiences] = useState([]);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const fetchExperiences = async (pageNum = 1) => {
    try {
      setLoading(true);

      const response = await adminService.getExperiences(
        q,
        pageNum
      );

      setExperiences(response.data);
      setPage(response.page);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(
      () => fetchExperiences(1),
      350
    );
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const handleDelete = async (exp) => {
    if (
      !window.confirm(
        `Delete "${exp.title}"? This also removes its comments and replies. This cannot be undone.`
      )
    ) {
      return;
    }

    try {
      setBusyId(exp._id);

      await adminService.deleteExperience(exp._id);

      setExperiences((prev) =>
        prev.filter((e) => e._id !== exp._id)
      );

      toast.success("Experience deleted.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete experience."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-5 relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search experiences by title or story..."
          className="w-full max-w-md rounded-xl border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3">Experience</th>
              <th className="px-5 py-3">Place</th>
              <th className="px-5 py-3">Author</th>
              <th className="px-5 py-3">Rating</th>
              <th className="px-5 py-3 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">
                  Loading...
                </td>
              </tr>
            ) : experiences.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">
                  No experiences found.
                </td>
              </tr>
            ) : (
              experiences.map((exp) => (
                <tr
                  key={exp._id}
                  className="border-b border-slate-50 last:border-0"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50">
                        <FiMessageSquare
                          className="text-amber-600"
                          size={14}
                        />
                      </div>

                      <p className="max-w-xs truncate font-medium text-slate-900">
                        {exp.title}
                      </p>
                    </div>
                  </td>

                  <td className="px-5 py-3 text-slate-600">
                    {exp.place?._id ? (
                      <Link
                        to={`/place/${exp.place._id}`}
                        target="_blank"
                        className="hover:text-blue-600"
                      >
                        {exp.place?.name || "—"}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </td>

                  <td className="px-5 py-3 text-slate-600">
                    @{exp.user?.username || "—"}
                  </td>

                  <td className="px-5 py-3 text-slate-600">
                    {exp.rating ? `${exp.rating} / 5` : "—"}
                  </td>

                  <td className="px-5 py-3">
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleDelete(exp)}
                        disabled={busyId === exp._id}
                        title="Delete experience"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => fetchExperiences(page - 1)}
            disabled={page <= 1}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm text-slate-500">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => fetchExperiences(page + 1)}
            disabled={page >= totalPages}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminExperiences;