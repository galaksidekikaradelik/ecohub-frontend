
import React, { useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  UserCheck,
  FolderKanban,
  Newspaper,
  Handshake,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

import {
  getDashboardStats,
  getLatestApplications,
} from "../../services/dashboardService";

const statisticsConfig = [
  {
    title: "Ümumi könüllülər",
    key: "totalVolunteers",
    note: "Bütün könüllülər",
    icon: Users,
    color: "green",
  },
  {
    title: "Yeni müraciətlər",
    key: "newVolunteers",
    note: "Baxılmağı gözləyən",
    icon: UserPlus,
    color: "blue",
  },
  {
    title: "Qəbul edilənlər",
    key: "acceptedVolunteers",
    note: "Təsdiqlənmiş könüllülər",
    icon: UserCheck,
    color: "orange",
  },
  {
    title: "Layihələr",
    key: "totalProjects",
    note: "İdarə olunan layihələr",
    icon: FolderKanban,
    color: "purple",
  },
];

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("az-AZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
};

const getStatusInfo = (status) => {
  const normalized = String(status || "").toLowerCase();

  if (
    normalized.includes("accept") ||
    normalized.includes("approved") ||
    normalized.includes("qəbul")
  ) {
    return {
      label: "Qəbul edildi",
      className: "admin-status-accepted",
    };
  }

  if (
    normalized.includes("review") ||
    normalized.includes("pending") ||
    normalized.includes("bax")
  ) {
    return {
      label: "Baxılır",
      className: "admin-status-review",
    };
  }

  return {
    label: "Yeni",
    className: "admin-status-new",
  };
};

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const [statsData, applicationsData] = await Promise.all([
        getDashboardStats(),
        getLatestApplications(),
      ]);

      setStats(statsData);
      setApplications(
        Array.isArray(applicationsData) ? applicationsData : []
      );
    } catch (err) {
      console.error("Dashboard məlumatları yüklənmədi:", err);

      setError(
        err.response?.data?.message ||
          "Dashboard məlumatlarını yükləmək mümkün olmadı."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const today = new Intl.DateTimeFormat("az-AZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <section className="admin-dashboard">
      <div className="admin-page-heading">
        <div>
          <h1>Dashboard</h1>
        </div>

        <span className="admin-today">{today}</span>
      </div>

      {error && (
        <div className="admin-dashboard-error">
          {error}
          <button type="button" onClick={loadDashboard}>
            <RefreshCw size={15} />
            Yenidən yoxla
          </button>
        </div>
      )}

      <div className="admin-stat-grid">
        {statisticsConfig.map((item) => {
          const Icon = item.icon;

          return (
            <div className="admin-stat-card" key={item.key}>
              <div className={`admin-stat-icon ${item.color}`}>
                <Icon size={22} />
              </div>

              <span>{item.title}</span>

              <strong>
                {loading ? "..." : stats?.[item.key] ?? 0}
              </strong>

              <small>{item.note}</small>
            </div>
          );
        })}
      </div>

      <div className="admin-dashboard-grid">
        <div className="admin-card admin-recent-card">
          <div className="admin-section-heading">
            <div>
              <h3>Son müraciətlər</h3>
              <p>Ən son göndərilmiş könüllü müraciətləri</p>
            </div>

            <a href="/admin/applications">
              Hamısına bax <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Ad soyad</th>
                  <th>E-poçt</th>
                  <th>Tarix</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4">Müraciətlər yüklənir...</td>
                  </tr>
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan="4">
                      Hələ heç bir müraciət daxil olmayıb.
                    </td>
                  </tr>
                ) : (
                  applications.map((person, index) => {
                    const name =
                      person.fullName ||
                      person.name ||
                      [person.firstName, person.lastName]
                        .filter(Boolean)
                        .join(" ") ||
                      "Adsız istifadəçi";

                    const email =
                      person.email ||
                      person.emailAddress ||
                      "—";

                    const date =
                      person.createdAt ||
                      person.applicationDate ||
                      person.createdDate ||
                      person.date;

                    const status = getStatusInfo(person.status);

                    return (
                      <tr key={person.id || person.email || index}>
                        <td>{name}</td>
                        <td>{email}</td>
                        <td>{formatDate(date)}</td>
                        <td>
                          <span
                            className={`admin-status ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-card admin-quick-card">
          <h3>Kontent bölmələri</h3>
          <p>Saytın kontentini buradan idarə edə bilərsən.</p>

          <a href="/admin/projects">
            <FolderKanban size={19} />
            <span>Layihələr</span>
            <ArrowUpRight size={16} />
          </a>

          <a href="/admin/news">
            <Newspaper size={19} />
            <span>Xəbərlər</span>
            <ArrowUpRight size={16} />
          </a>

          <a href="/admin/partners">
            <Handshake size={19} />
            <span>Tərəfdaşlar</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;
