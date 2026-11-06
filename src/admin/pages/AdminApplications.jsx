
import React, { useState } from "react";
import { Search, Eye, X } from "lucide-react";

const initialApplications = [
  {
    id: 1,
    name: "Aysel Məmmədova",
    email: "aysel@example.com",
    phone: "+994 50 123 45 67",
    date: "2026-11-06",
    status: "Yeni",
    education: "Bakalavr",
    institution: "Bakı Dövlət Universiteti",
    specialty: "Ekologiya",
    languages: "Azərbaycan dili, İngilis dili",
    interests: "Ekoloji aksiyalar, Kontent hazırlanması",
    address: "Bakı, Azərbaycan"
  },
  {
    id: 2,
    name: "Murad Əliyev",
    email: "murad@example.com",
    phone: "+994 55 234 56 78",
    date: "2026-11-05",
    status: "Baxılır",
    education: "Magistr",
    institution: "Azərbaycan Texniki Universiteti",
    specialty: "Ətraf mühit mühəndisliyi",
    languages: "Azərbaycan dili, İngilis dili, Rus dili",
    interests: "Layihə idarəetməsi",
    address: "Bakı, Azərbaycan"
  },
  {
    id: 3,
    name: "Nigar Həsənova",
    email: "nigar@example.com",
    phone: "+994 70 345 67 89",
    date: "2026-11-04",
    status: "Qəbul edildi",
    education: "Bakalavr",
    institution: "ADA Universiteti",
    specialty: "Beynəlxalq münasibətlər",
    languages: "Azərbaycan dili, İngilis dili",
    interests: "Videolarda iştirak",
    address: "Sumqayıt, Azərbaycan"
  }
];

function AdminApplications() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Hamısı");
  const [selected, setSelected] = useState(null);

  const updateStatus = (id, status) => {
    setApplications((prev) =>
      prev.map((item) => item.id === id ? { ...item, status } : item)
    );

    if (selected?.id === id) {
      setSelected((prev) => ({ ...prev, status }));
    }
  };

  const filteredApplications = applications.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "Hamısı" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusClass = (status) => {
    if (status === "Yeni") return "admin-status-new";
    if (status === "Baxılır") return "admin-status-review";
    if (status === "Qəbul edildi") return "admin-status-accepted";
    return "admin-status-rejected";
  };

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Könüllü müraciətləri</h1>
          <p>Göndərilmiş könüllü müraciətlərini nəzərdən keçir.</p>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar admin-app-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              className="admin-input"
              placeholder="Ad və ya e-poçt üzrə axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="admin-select admin-filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>Hamısı</option>
            <option>Yeni</option>
            <option>Baxılır</option>
            <option>Qəbul edildi</option>
            <option>Rədd edildi</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ad soyad</th>
                <th>E-poçt</th>
                <th>Telefon</th>
                <th>Tarix</th>
                <th>Status</th>
                <th>Ətraflı</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>{item.date}</td>
                  <td>
                    <select
                      className={`admin-status-select ${statusClass(item.status)}`}
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value)}
                    >
                      <option>Yeni</option>
                      <option>Baxılır</option>
                      <option>Qəbul edildi</option>
                      <option>Rədd edildi</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="admin-icon-btn"
                      onClick={() => setSelected(item)}
                      title="Müraciətə bax"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredApplications.length === 0 && (
            <div className="admin-empty">Müraciət tapılmadı.</div>
          )}
        </div>
      </div>

      {selected && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal admin-application-modal">
            <div className="admin-modal-header">
              <div>
                <h2>{selected.name}</h2>
                <p>Könüllü müraciətinin detalları</p>
              </div>
              <button className="admin-icon-btn" onClick={() => setSelected(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="admin-detail-grid">
              <div><span>E-poçt</span><strong>{selected.email}</strong></div>
              <div><span>Telefon</span><strong>{selected.phone}</strong></div>
              <div><span>Tarix</span><strong>{selected.date}</strong></div>
              <div><span>Ünvan</span><strong>{selected.address}</strong></div>
              <div><span>Təhsil</span><strong>{selected.education}</strong></div>
              <div><span>Təhsil müəssisəsi</span><strong>{selected.institution}</strong></div>
              <div><span>İxtisas</span><strong>{selected.specialty}</strong></div>
              <div><span>Dil bilikləri</span><strong>{selected.languages}</strong></div>
              <div className="admin-detail-full"><span>Maraqlar</span><strong>{selected.interests}</strong></div>
            </div>

            <div className="admin-modal-actions">
              <button className="admin-btn admin-btn-secondary" onClick={() => setSelected(null)}>Bağla</button>
              <select
                className="admin-select admin-detail-status"
                value={selected.status}
                onChange={(e) => updateStatus(selected.id, e.target.value)}
              >
                <option>Yeni</option>
                <option>Baxılır</option>
                <option>Qəbul edildi</option>
                <option>Rədd edildi</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminApplications;
