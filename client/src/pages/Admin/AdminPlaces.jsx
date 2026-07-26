import { useEffect, useState } from "react";
import {
  FiCheckCircle,
  FiMapPin,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

import { adminService } from "../../services/admin.service";

const AdminPlaces = () => {
  const [places, setPlaces] = useState([]);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const fetchPlaces = async (pageNum = 1) => {
    try {
      setLoading(true);

      const response = await adminService.getPlaces(
        q,
        pageNum
      );

      setPlaces(response.data);
      setPage(response.page);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchPlaces(1), 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const handleToggleVerify = async (place) => {
    try {
      setBusyId(place._id);

      const response =
        await adminService.toggleVerifyPlace(place._id);

      setPlaces((prev) =>
        prev.map((p) =>
          p._id === place._id
            ? { ...p, isVerified: response.data.isVerified }
            : p
        )
      );

      toast.success(
        response.data.isVerified
          ? "Place verified."
          : "Verification removed."
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update place."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (place) => {
    if (
      !window.confirm(
        `Delete "${place.name}"? This also removes all its experiences. This cannot be undone.`
      )
    ) {
      return;
    }

    try {
      setBusyId(place._id);

      await adminService.deletePlace(place._id);

      setPlaces((prev) =>
        prev.filter((p) => p._id !== place._id)
      );

      toast.success("Place deleted.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete place."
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
          placeholder="Search places by name, city, or category..."
          className="w-full max-w-md rounded-xl border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3">Place</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Creator</th>
              <th className="px-5 py-3">Status</th>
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
            ) : places.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">
                  No places found.
                </td>
              </tr>
            ) : (
              places.map((place) => (
                <tr
                  key={place._id}
                  className="border-b border-slate-50 last:border-0"
                >
                  <td className="px-5 py-3">
                    <Link
                      to={`/place/${place._id}`}
                      target="_blank"
                      className="flex items-center gap-3 hover:text-blue-600"
                    >
                      {place.images?.[0]?.url ? (
                        <img
                          src={place.images[0].url}
                          alt={place.name}
                          className="h-9 w-9 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                          <FiMapPin
                            className="text-blue-600"
                            size={14}
                          />
                        </div>
                      )}

                      <div>
                        <p className="font-medium text-slate-900">
                          {place.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {place.city}, {place.state}
                        </p>
                      </div>
                    </Link>
                  </td>

                  <td className="px-5 py-3 text-slate-600">
                    {place.category}
                  </td>

                  <td className="px-5 py-3 text-slate-600">
                    @{place.createdBy?.username || "—"}
                  </td>

                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        place.isVerified
                          ? "bg-green-50 text-green-600"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {place.isVerified
                        ? "Verified"
                        : "Unverified"}
                    </span>
                  </td>

                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() =>
                          handleToggleVerify(place)
                        }
                        disabled={busyId === place._id}
                        title="Toggle verified"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-green-50 hover:text-green-600 disabled:opacity-50"
                      >
                        <FiCheckCircle size={15} />
                      </button>

                      <button
                        onClick={() => handleDelete(place)}
                        disabled={busyId === place._id}
                        title="Delete place"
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
            onClick={() => fetchPlaces(page - 1)}
            disabled={page <= 1}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm text-slate-500">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => fetchPlaces(page + 1)}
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

export default AdminPlaces;