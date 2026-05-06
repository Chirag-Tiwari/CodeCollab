import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ROUTES } from "../utils/constants";

// Layout
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

// Route guard
import ProtectedRoute from "../components/common/ProtectedRoute";

// Pages
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Editor from "../pages/Editor";
import NotFound from "../pages/NotFound";
import Explore from "../pages/Explore";

// Pages that should NOT show Navbar/Sidebar
const AUTH_ROUTES = [ROUTES.LOGIN, ROUTES.REGISTER, ROUTES.HOME];

const AppRoutes = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAuthPage = AUTH_ROUTES.includes(
    location.pathname as (typeof AUTH_ROUTES)[number]
  );

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-bg-base)" }}
    >
      {/* Navbar — hidden on auth pages */}
      {!isAuthPage && <Navbar />}

      {/* Sidebar — hidden on auth pages */}
      {!isAuthPage && (
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <main
        style={{
          paddingTop: isAuthPage ? "0" : "var(--navbar-height)",
          // No left padding — sidebar is overlay on all screens
        }}
      >
        <Routes>
          {/* Public Routes */}
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.REGISTER} element={<Register />} />
          <Route path="/explore" element={<Explore />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
            <Route path={ROUTES.EDITOR} element={<Editor />} />
            <Route path={ROUTES.EDITOR_SESSION} element={<Editor />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

export default AppRoutes;
