import { useState } from "react";
import { Navigate } from "react-router-dom";
import {
  FiFlag,
  FiGrid,
  FiMapPin,
  FiMessageSquare,
  FiUsers,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import PageHeader from "../../components/ui/PageHeader";

import AdminDashboard from "./AdminDashboard";
import AdminUsers from "./AdminUsers";
import AdminPlaces from "./AdminPlaces";
import AdminExperiences from "./AdminExperiences";
import AdminReports from "./AdminReports";

const TABS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: FiGrid,
    component: AdminDashboard,
  },
  {
    id: "users",
    label: "Users",
    icon: FiUsers,
    component: AdminUsers,
  },
  {
    id: "places",
    label: "Places",
    icon: FiMapPin,
    component: AdminPlaces,
  },
  {
    id: "experiences",
    label: "Experiences",
    icon: FiMessageSquare,
    component: AdminExperiences,
  },
  {
    id: "reports",
    label: "Reports",
    icon: FiFlag,
    component: AdminReports,
  },
];

const AdminPanel = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const ActiveComponent =
    TABS.find((t) => t.id === activeTab)?.component ||
    AdminDashboard;

  return (
    <>
      <PageHeader
        title="Admin Panel"
        subtitle="Manage users, places, experiences, and reports across Hiddenly."
      />

      <section className="px-6 py-10">
        <div className="mx-auto flex max-w-7xl gap-8">
          {/* Sidebar */}
          <aside className="w-56 shrink-0">
            <nav className="space-y-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <ActiveComponent />
          </div>
        </div>
      </section>
    </>
  );
};

export default AdminPanel;