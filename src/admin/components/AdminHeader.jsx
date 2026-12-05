import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  Search,
  LogOut,
} from "lucide-react";

import { adminLogout } from "../../services/authService";

function AdminHeader({ onMenuClick, title = "İdarəetmə paneli" }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    adminLogout();

    // Köhnə login məlumatını da sil
    sessionStorage.removeItem("ecohub-admin");

    navigate("/admin/login", { replace: true });
  };

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button
          className="admin-menu-toggle"
          onClick={onMenuClick}
          aria-label="Menyunu aç"
        >
          <Menu size={22} />
        </button>

        <div className="admin-header-title">
          <h2>{title}</h2>
        </div>
      </div>

      <div className="admin-header-right">
        <div className="admin-header-search">
          <Search size={17} />
          <span>Admin panel</span>
        </div>

        <button
          className="admin-notification-btn"
          title="Bildirişlər"
          aria-label="Bildirişlər"
          type="button"
        >
          <Bell size={19} />
          <span />
        </button>

        <div className="admin-header-avatar" title="Admin">
          A
        </div>

        <button
          className="admin-logout-btn"
          onClick={handleLogout}
          type="button"
          title="Hesabdan çıxış"
        >
          <LogOut size={18} />
          <span>Çıxış</span>
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;
