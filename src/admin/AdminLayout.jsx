
import React, { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import "../style/admin/admin.css";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isLoggedIn = sessionStorage.getItem("ecohub-admin");

  if (!isLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  const pageTitles = {
    "/admin": "Dashboard",
    "/admin/applications": "Könüllü müraciətləri",
    "/admin/projects": "Layihələr",
    "/admin/news": "Xəbərlər",
    "/admin/partners": "Tərəfdaşlar"
  };

  const title = pageTitles[location.pathname] || "İdarəetmə paneli";

  return (
    <div className="admin-page">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="admin-main">
        <AdminHeader
          title={title}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
