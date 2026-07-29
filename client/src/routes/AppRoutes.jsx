import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import Explore from "../pages/Explore/Explore";
import Place from "../pages/Place/Place";
import Login from "../pages/Login/Login";
import ForgotPassword from "../pages/Login/ForgotPassword";
import ResetPassword from "../pages/Login/ResetPassword";
import Register from "../pages/Register/Register";
import Profile from "../pages/Profile/Profile";
import AddPlace from "../pages/AddPlace/AddPlace";
import Notifications from "../pages/Notifications/Notifications";
import ExploreMap from "../pages/ExploreMap";
import EditProfile from "../pages/Profile/EditProfile";
import SearchResults from "../pages/Search/SearchResults";
import Collections from "../pages/Collections/Collections";
import CollectionDetail from "../pages/Collections/CollectionDetail";
import AdminPanel from "../pages/Admin/AdminPanel";
import Leaderboard from "../pages/Leaderboard/Leaderboard";
import NotFound from "../pages/NotFound/NotFound";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}

export default AppRoutes;