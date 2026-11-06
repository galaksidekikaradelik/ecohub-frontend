
import React from "react";
import {
  Users,
  UserPlus,
  UserCheck,
  FolderKanban,
  Newspaper,
  Handshake,
  ArrowUpRight
} from "lucide-react";

const statistics = [
  {
    title: "Ümumi müraciətlər",
    value: "128",
    note: "Bütün könüllü müraciətləri",
    icon: Users,
    color: "green"
  },
  {
    title: "Yeni müraciətlər",
    value: "24",
    note: "Baxılmağı gözləyən",
    icon: UserPlus,
    color: "blue"
  },
  {
    title: "Qəbul edilənlər",
    value: "76",
    note: "Təsdiqlənmiş könüllülər",
    icon: UserCheck,
    color: "orange"
  },
  {
    title: "Layihələr",
    value: "12",
    note: "İdarə olunan layihələr",
    icon: FolderKanban,
    color: "purple"
  }
];

const recentApplications = [
  { name: "Aysel Məmmədova", email: "aysel@example.com", date: "06.11.2026", status: "Yeni" },
  { name: "Murad Əliyev", email: "murad@example.com", date: "05.11.2026", status: "Baxılır" },
  { name: "Nigar Həsənova", email: "nigar@example.com", date: "04.11.2026", status: "Qəbul edildi" },
  { name: "Elvin Quliyev", email: "elvin@example.com", date: "03.11.2026", status: "Yeni" }
];

function AdminDashboard() {
  return (
    <section className="admin-dashboard">
      <div className="admin-page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>EcoHub idarəetmə panelinin ümumi vəziyyəti.</p>
        </div>

        <span className="admin-today">6 Noyabr 2026</span>
      </div>

      <div className="admin-stat-grid">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="admin-stat-card" key={item.title}>
              <div className={`admin-stat-icon ${item.color}`}>
                <Icon size={22} />
              </div>

              <span>{item.title}</span>
              <strong>{item.value}</strong>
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
            <a href="/admin/applications">Hamısına bax <ArrowUpRight size={15} /></a>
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
                {recentApplications.map((person) => (
                  <tr key={person.email}>
                    <td>{person.name}</td>
                    <td>{person.email}</td>
                    <td>{person.date}</td>
                    <td>
                      <span className={`admin-status ${
                        person.status === "Yeni"
                          ? "admin-status-new"
                          : person.status === "Baxılır"
                          ? "admin-status-review"
                          : "admin-status-accepted"
                      }`}>
                        {person.status}
                      </span>
                    </td>
                  </tr>
                ))}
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
