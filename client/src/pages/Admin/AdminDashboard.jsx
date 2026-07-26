import { useEffect, useState } from "react";
import {
  FiUsers,
  FiMapPin,
  FiMessageSquare,
  FiFlag,
  FiUserX,
  FiTrendingUp,
} from "react-icons/fi";

import { adminService } from "../../services/admin.service";

const STAT_CARDS = [
  {
    key: "totalUsers",
    label: "Total Users",
    icon: FiUsers,
    color: "blue",
  },
  {
    key: "totalPlaces",
    label: "Total Places",
    icon: FiMapPin,
    color: "green",
  },
  {
    key: "totalExperiences",
    label: "Total Experiences",
    icon: FiMessageSquare,
    color: "amber",
  },
  {
    key: "pendingReports",
    label: "Pending Reports",
    icon: FiFlag,
    color: "rose",
  },
  {
    key: "bannedUsers",
    label: "Banned Users",
    icon: FiUserX,
    color: "slate",
  },
  {
    key: "newUsersLast7Days",
    label: "New Users (7d)",
    icon: FiTrendingUp,
    color: "indigo",
  },
];

const COLOR_MAP = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  amber: "bg-amber-50 text-amber-600",
  rose: "bg-rose-50 text-rose-600",
  slate: "bg-slate-100 text-slate-600",
  indigo: "bg-indigo-50 text-indigo-600",
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminService.getStats();
        setStats(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-2xl bg-slate-100"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {STAT_CARDS.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.key}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${
                COLOR_MAP[card.color]
              }`}
            >
              <Icon size={22} />
            </div>

            <h3 className="text-3xl font-bold text-slate-900">
              {stats?.[card.key] ?? 0}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {card.label}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default AdminDashboard;