
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Newspaper,
  Handshake,
  LogOut,
  Leaf,
  X
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", path: "/admin", icon: LayoutDashboard, end: true },
  { title: "Könüllü müraciətləri", path: "/admin/applications", icon: Users },
  { title: "Layihələr", path: "/admin/projects", icon: FolderKanban },
  { title: "Xəbərlər", path: "/admin/news", icon: Newspaper },
  { title: "Tərəfdaşlar", path: "/admin/partners", icon: Handshake }
];

function AdminSidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("ecohub-admin");
    navigate("/admin/login");
  };

  return (
    <>
      {isOpen && (
        <div className="admin-sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        <div className="admin-sidebar-brand">
          <div className="admin-brand-icon">
            <Leaf size={25} />
          </div>

          <div>
            <h2>EcoHub</h2>
            <span>ADMIN PANEL</span>
          </div>

          <button
            className="admin-sidebar-close"
            onClick={onClose}
            aria-label="Menyunu bağla"
          >
            <X size={20} />
          </button>
        </div>

        <div className="admin-sidebar-label">İDARƏETMƏ</div>

        <nav className="admin-sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `admin-nav-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-user">
            <div className="admin-user-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Admin hesabı</span>
            </div>
          </div>

          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Çıxış</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
