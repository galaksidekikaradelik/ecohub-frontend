import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  HandHeart,
  UsersRound,
  ClipboardList,
  Award,
  Sprout,
  Newspaper,
  Handshake,
  LogOut,
  Settings,
  X,
  Mail,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    title: "Könüllü müraciətləri",
    path: "/admin/applications",
    icon: ClipboardList,
  },
  {
    title: "Könüllülər",
    path: "/admin/volunteers",
    icon: HandHeart,
  },
  {
    title: "Komandalar",
    path: "/admin/teams",
    icon: UsersRound,
  },
  {
    title: "Sertifikatlar",
    path: "/admin/certificates",
    icon: Award,
  },
  {
    title: "Layihələr",
    path: "/admin/projects",
    icon: Sprout,
  },
  {
    title: "Xəbərlər",
    path: "/admin/news",
    icon: Newspaper,
  },
  {
    title: "Tərəfdaşlar",
    path: "/admin/partners",
    icon: Handshake,
  },
  {
    title: "Əlaqə mesajları",
    path: "/admin/contacts",
    icon: Mail,
},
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
        <div
          className="admin-sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        <div className="admin-sidebar-green-shape" />

        <div className="admin-sidebar-brand">
          <div className="admin-brand-icon">
            <img src="/favicon.png" alt="EcoHub" />
          </div>

          <div className="admin-brand-text">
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
                title={item.title}
              >
                <Icon size={22} strokeWidth={1.9} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <button
            className="admin-sidebar-settings"
            type="button"
            title="Tənzimləmələr"
          >
            <Settings size={22} strokeWidth={1.9} />
          </button>

          <button
            className="admin-logout-btn"
            onClick={handleLogout}
            title="Çıxış"
          >
            <LogOut size={22} strokeWidth={1.9} />
          </button>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
