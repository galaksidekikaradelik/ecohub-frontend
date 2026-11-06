
import React from "react";
import { Menu, Bell, Search } from "lucide-react";

function AdminHeader({ onMenuClick, title = "İdarəetmə paneli" }) {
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

        <div>
          <span className="admin-header-caption">ECOHUB / ADMIN</span>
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
        >
          <Bell size={19} />
          <span />
        </button>

        <div className="admin-header-avatar">A</div>
      </div>
    </header>
  );
}

export default AdminHeader;
