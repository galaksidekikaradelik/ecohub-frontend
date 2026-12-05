
import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";

import { isAdminAuthenticated } from "../services/authService";

import "../style/admin/admin.css";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isLoggedIn = isAdminAuthenticated();

  if (!isLoggedIn) {
    return null;
  }

  const pageTitles = {
    "/admin": "Dashboard",
    "/admin/applications": "Könüllü müraciətləri",
    "/admin/volunteers": "Könüllülər",
    "/admin/teams": "Komandalar",
    "/admin/certificates": "Sertifikatlar",
    "/admin/projects": "Layihələr",
    "/admin/news": "Xəbərlər",
    "/admin/partners": "Tərəfdaşlar",
  };

  const title =
    pageTitles[location.pathname] || "İdarəetmə paneli";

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
