import { useState } from "react";
import { Routes, Route, useLocation, Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "../utils/constants";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Editor from "../pages/Editor";
import NotFound from "../pages/NotFound";
import useAuth from "../hooks/useAuth";

const AUTH_ROUTES = [ROUTES.LOGIN, ROUTES.REGISTER, ROUTES.HOME];

// ── Redirects to dashboard if already logged in ──
const PublicRoute = () => {
  const { isLoggedIn } = useAuth();
  if (isLoggedIn) return <Navigate to={ROUTES.DASHBOARD} replace />;
  return <Outlet />;
};

const AppRoutes = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAuthPage = AUTH_ROUTES.includes(
    location.pathname as (typeof AUTH_ROUTES)[number]
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-base)" }}>
      {!isAuthPage && <Navbar />}

      {!isAuthPage && (
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      )}

      <main style={{ paddingTop: isAuthPage ? "0" : "var(--navbar-height)" }}>
        <Routes>
          {/* Public routes — redirect to dashboard if logged in */}
          <Route element={<PublicRoute />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.REGISTER} element={<Register />} />
          </Route>

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
            <Route path={ROUTES.EDITOR} element={<Editor />} />
            <Route path={ROUTES.EDITOR_CODE} element={<Editor />} />
            <Route path={ROUTES.EDITOR_SESSION} element={<Editor />} />
          </Route>

          <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

export default AppRoutes;
