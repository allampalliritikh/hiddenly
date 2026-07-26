import { useEffect, useState } from "react";
import { FiSearch, FiShield, FiUser, FiUserX } from "react-icons/fi";
import toast from "react-hot-toast";

import { adminService } from "../../services/admin.service";
import { useAuth } from "../../context/AuthContext";

const AdminUsers = () => {
  const { user: currentUser } = useAuth();
  const currentUserId = currentUser?.id || currentUser?._id;

  const [users, setUsers] = useState([]);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const fetchUsers = async (pageNum = 1) => {
    try {
      setLoading(true);

      const response = await adminService.getUsers(
        q,
        pageNum
      );

      setUsers(response.data);
      setPage(response.page);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchUsers(1), 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const handleToggleBan = async (u) => {
    if (
      !window.confirm(
        `${u.isBanned ? "Unban" : "Ban"} @${u.username}?`
      )
    ) {
      return;
    }

    try {
      setBusyId(u._id);

      const response = await adminService.toggleBanUser(
        u._id
      );

      setUsers((prev) =>
        prev.map((usr) =>
          usr._id === u._id
            ? { ...usr, isBanned: response.data.isBanned }
            : usr
        )
      );

      toast.success(
        response.data.isBanned
          ? "User banned."
          : "User unbanned."
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update user."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleRole = async (u) => {
    const newRole = u.role === "admin" ? "user" : "admin";

    if (
      !window.confirm(
        `Make @${u.username} ${newRole === "admin" ? "an admin" : "a regular user"}?`
      )
    ) {
      return;
    }

    try {
      setBusyId(u._id);

      await adminService.setUserRole(u._id, newRole);

      setUsers((prev) =>
        prev.map((usr) =>
          usr._id === u._id
            ? { ...usr, role: newRole }
            : usr
        )
      );

      toast.success(`Role updated to ${newRole}.`);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update role."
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
          placeholder="Search users by name, username, or email..."
          className="w-full max-w-md rounded-xl border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3">User</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th>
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
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr
                  key={u._id}
                  className="border-b border-slate-50 last:border-0"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      {u.avatar ? (
                        <img
                          src={u.avatar}
                          alt={u.fullName}
                          className="h-9 w-9 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50">
                          <FiUser className="text-blue-600" size={14} />
                        </div>
                      )}

                      <div>
                        <p className="font-medium text-slate-900">
                          {u.fullName}
                        </p>
                        <p className="text-xs text-slate-500">
                          @{u.username}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-3 text-slate-600">
                    {u.email}
                  </td>

                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        u.role === "admin"
                          ? "bg-indigo-50 text-indigo-600"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>

                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        u.isBanned
                          ? "bg-red-50 text-red-600"
                          : "bg-green-50 text-green-600"
                      }`}
                    >
                      {u.isBanned ? "Banned" : "Active"}
                    </span>
                  </td>

                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      {u._id !== currentUserId && (
                        <>
                          <button
                            onClick={() =>
                              handleToggleRole(u)
                            }
                            disabled={busyId === u._id}
                            title="Toggle admin role"
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-50"
                          >
                            <FiShield size={15} />
                          </button>

                          <button
                            onClick={() =>
                              handleToggleBan(u)
                            }
                            disabled={busyId === u._id}
                            title={
                              u.isBanned
                                ? "Unban user"
                                : "Ban user"
                            }
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          >
                            <FiUserX size={15} />
                          </button>
                        </>
                      )}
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
            onClick={() => fetchUsers(page - 1)}
            disabled={page <= 1}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm text-slate-500">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => fetchUsers(page + 1)}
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

export default AdminUsers;