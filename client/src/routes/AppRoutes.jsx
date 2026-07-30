import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

// Route-level code splitting: each page is only
// downloaded when the user actually navigates to it,
// instead of all being bundled into the initial load.
const Home = lazy(() => import("../pages/Home/Home"));
const Explore = lazy(() => import("../pages/Explore/Explore"));
const Place = lazy(() => import("../pages/Place/Place"));
const Login = lazy(() => import("../pages/Login/Login"));
const ForgotPassword = lazy(() =>
  import("../pages/Login/ForgotPassword")
);
const ResetPassword = lazy(() =>
  import("../pages/Login/ResetPassword")
);
const Register = lazy(() => import("../pages/Register/Register"));
const Profile = lazy(() => import("../pages/Profile/Profile"));
const AddPlace = lazy(() => import("../pages/AddPlace/AddPlace"));
const Notifications = lazy(() =>
  import("../pages/Notifications/Notifications")
);
const ExploreMap = lazy(() => import("../pages/ExploreMap"));
const EditProfile = lazy(() =>
  import("../pages/Profile/EditProfile")
);
const SearchResults = lazy(() =>
  import("../pages/Search/SearchResults")
);
const Collections = lazy(() =>
  import("../pages/Collections/Collections")
);
const CollectionDetail = lazy(() =>
  import("../pages/Collections/CollectionDetail")
);
const AdminPanel = lazy(() => import("../pages/Admin/AdminPanel"));
const Leaderboard = lazy(() =>
  import("../pages/Leaderboard/Leaderboard")
);
const NotFound = lazy(() => import("../pages/NotFound/NotFound"));

// Simple, theme-matching fallback shown while a lazy
// page chunk is downloading. Kept intentionally minimal
// so it doesn't itself add noticeable weight.
const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
  </div>
);

function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Main Layout */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />

            <Route
              path="/explore"
              element={<Explore />}
            />

            <Route path="/map" element={<ExploreMap />} />

            <Route
              path="/search"
              element={<SearchResults />}
            />

            <Route
              path="/collections"
              element={
                <ProtectedRoute>
                  <Collections />
                </ProtectedRoute>
              }
            />

            <Route
              path="/collections/:id"
              element={<CollectionDetail />}
            />

            <Route
              path="/admin"
              element={<AdminPanel />}
            />

            <Route
              path="/leaderboard"
              element={<Leaderboard />}
            />

            <Route
              path="/profile/edit"
              element={
                <ProtectedRoute>
                  <EditProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/place/:id"
              element={<Place />}
            />

            <Route
              path="/profile/:username"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/notifications"
              element={
                <ProtectedRoute>
                  <Notifications />
                </ProtectedRoute>
              }
            />

            <Route
              path="/add-place"
              element={
                <ProtectedRoute>
                  <AddPlace />
                </ProtectedRoute>
              }
            />

            {/* Catch-all 404 — must be the last route
                inside MainLayout so the navbar still shows */}
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route
            path="/place/:id/edit"
            element={
              <ProtectedRoute>
                <AddPlace />
              </ProtectedRoute>
            }
          />

          {/* Auth Routes */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password/:token"
            element={<ResetPassword />}
          />

          <Route
            path="/register"
            element={<Register />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRoutes;