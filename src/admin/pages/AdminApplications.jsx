
import React, { useEffect, useMemo, useState } from "react";
import { Search, Eye, X, RefreshCw, Save } from "lucide-react";

import {
  getApplications,
  getApplicationById,
  getVolunteerTeams,
  updateVolunteerStatus,
} from "../../services/volunteerService";

function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [teams, setTeams] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Hamısı");
  const [selected, setSelected] = useState(null);

  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Yeni");

  const statusOptions = [
    "Yeni",
    "Baxılır",
    "Qəbul edildi",
    "Rədd edildi",
  ];

  // Müraciətləri backend-dən yüklə
  const loadApplications = async () => {
    setLoading(true);
    setError("");

    try {
      const applicationsData = await getApplications();

      setApplications(
        Array.isArray(applicationsData)
          ? applicationsData
          : []
      );
    } catch (err) {
      console.error("Müraciətlər yüklənmədi:", err);

      setError(
        err.response?.data?.message ||
          "Müraciətləri yükləmək mümkün olmadı."
      );
    } finally {
      setLoading(false);
    }

    // Komandaları ayrıca yüklə
    try {
      const teamsData = await getVolunteerTeams();

      setTeams(
        Array.isArray(teamsData)
          ? teamsData
          : []
      );
    } catch (err) {
      console.error("Komandalar yüklənmədi:", err);
      setTeams([]);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  // Status məlumatları
  const getStatusInfo = (status) => {
    const value = String(status || "").toLowerCase();

    if (
      value.includes("accept") ||
      value.includes("approved") ||
      value.includes("qəbul")
    ) {
      return {
        label: "Qəbul edildi",
        className: "admin-status-accepted",
      };
    }

    if (
      value.includes("reject") ||
      value.includes("declined") ||
      value.includes("rədd")
    ) {
      return {
        label: "Rədd edildi",
        className: "admin-status-rejected",
      };
    }

    if (
      value.includes("review") ||
      value.includes("bax")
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

  const getName = (item) =>
    item.fullName ||
    item.name ||
    [item.firstName, item.lastName]
      .filter(Boolean)
      .join(" ") ||
    "Adsız istifadəçi";

  const getEmail = (item) =>
    item.email || item.emailAddress || "—";

  const getPhone = (item) =>
    item.phone || item.phoneNumber || "—";

  const getDate = (item) => {
    const value =
      item.appliedAt ||
      item.createdAt ||
      item.applicationDate ||
      item.createdDate ||
      item.date;

    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return new Intl.DateTimeFormat("az-AZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  // Axtarış və status filtri
  const filtered = useMemo(() => {
    return applications.filter((item) => {
      const name = getName(item).toLowerCase();
      const email = getEmail(item).toLowerCase();
      const query = search.toLowerCase();

      const matchesSearch =
        name.includes(query) ||
        email.includes(query);

      const status = getStatusInfo(item.status).label;

      const matchesStatus =
        statusFilter === "Hamısı" ||
        status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  // Müraciətin detallarını aç
  const openDetails = async (item) => {
    setSelected(item);
    setSelectedStatus(getStatusInfo(item.status).label);
    setSuccess("");
    setError("");
    setDetailLoading(true);

    try {
      const details = await getApplicationById(item.id);
      const applicationDetails = details || item;

      setSelected(applicationDetails);

      setSelectedStatus(
        getStatusInfo(applicationDetails.status).label
      );
    } catch (err) {
      console.error(
        "Müraciət detalları yüklənmədi:",
        err
      );

      setSelected(item);
      setSelectedStatus(getStatusInfo(item.status).label);
    } finally {
      setDetailLoading(false);
    }
  };

  // Statusu backend-də yenilə
  const handleStatusUpdate = async () => {
    if (!selected?.id || !selectedStatus) return;

    setUpdatingStatus(true);
    setError("");
    setSuccess("");

    try {
      const updatedVolunteer = await updateVolunteerStatus(
        selected.id,
        selectedStatus
      );

      const updatedData = {
        ...selected,
        ...(updatedVolunteer || {}),
        status: selectedStatus,
      };

      setSelected(updatedData);

      setApplications((previous) =>
        previous.map((item) =>
          item.id === selected.id
            ? { ...item, ...updatedData }
            : item
        )
      );

      setSuccess("Status uğurla yeniləndi.");

      // Backend-dən siyahını yenidən yüklə
      const freshApplications = await getApplications();

      setApplications(
        Array.isArray(freshApplications)
          ? freshApplications
          : []
      );
    } catch (err) {
      console.error("Status dəyişdirilmədi:", err);

      setError(
        err.response?.data?.message ||
          "Statusu yeniləmək mümkün olmadı."
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Məlumatları ekranda göstərmək üçün
  const detailValue = (value) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "—";
    }

    if (Array.isArray(value)) {
      return value.join(", ");
    }

    if (typeof value === "object") {
      return value.name || value.title || JSON.stringify(value);
    }

    return String(value);
  };

  const closeDetails = () => {
    setSelected(null);
    setDetailLoading(false);
    setSuccess("");
    setError("");
  };

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Könüllü müraciətləri</h1>
        </div>

        <button
          type="button"
          className="admin-icon-btn"
          onClick={loadApplications}
          disabled={loading}
          title="Yenilə"
        >
          <RefreshCw size={18} />
        </button>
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
            className="admin-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="Hamısı">Hamısı</option>

            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {error && !selected && (
          <div className="admin-dashboard-error">
            {error}

            <button
              type="button"
              onClick={loadApplications}
            >
              Yenidən yoxla
            </button>
          </div>
        )}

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
              {loading ? (
                <tr>
                  <td colSpan="6">
                    Müraciətlər yüklənir...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    {applications.length === 0
                      ? "Hələ heç bir müraciət daxil olmayıb."
                      : "Axtarışa uyğun müraciət tapılmadı."}
                  </td>
                </tr>
              ) : (
                filtered.map((item, index) => {
                  const status = getStatusInfo(item.status);

                  return (
                    <tr key={item.id || index}>
                      <td>{getName(item)}</td>
                      <td>{getEmail(item)}</td>
                      <td>{getPhone(item)}</td>
                      <td>{getDate(item)}</td>

                      <td>
                        <span
                          className={`admin-status ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => openDetails(item)}
                          title="Ətraflı bax"
                        >
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div
          className="admin-modal-backdrop"
          onClick={closeDetails}
        >
          <div
            className="admin-modal admin-application-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <div>
                <h2>{getName(selected)}</h2>
                <p>Könüllü müraciətinin detalları</p>
              </div>

              <button
                type="button"
                className="admin-icon-btn"
                onClick={closeDetails}
              >
                <X size={21} />
              </button>
            </div>

            {detailLoading ? (
              <p>Müraciət məlumatları yüklənir...</p>
            ) : (
              <>
                <div className="admin-detail-grid">
                  <div>
                    <span>E-poçt</span>
                    <strong>
                      {detailValue(getEmail(selected))}
                    </strong>
                  </div>

                  <div>
                    <span>Telefon</span>
                    <strong>
                      {detailValue(getPhone(selected))}
                    </strong>
                  </div>

                  <div>
                    <span>Tarix</span>
                    <strong>{getDate(selected)}</strong>
                  </div>

                  <div>
                    <span>Ünvan</span>
                    <strong>
                      {detailValue(selected.address)}
                    </strong>
                  </div>

                  <div>
                    <span>Təhsil</span>
                    <strong>
                      {detailValue(selected.education)}
                    </strong>
                  </div>

                  <div>
                    <span>Təhsil müəssisəsi</span>
                    <strong>
                      {detailValue(selected.institution)}
                    </strong>
                  </div>

                  <div>
                    <span>İxtisas</span>
                    <strong>
                      {detailValue(selected.specialty)}
                    </strong>
                  </div>

                  <div>
                    <span>Dil bilikləri</span>
                    <strong>
                      {detailValue(selected.languages)}
                    </strong>
                  </div>

                  <div className="admin-detail-full">
                    <span>Maraqlar</span>
                    <strong>
                      {detailValue(selected.interests)}
                    </strong>
                  </div>

                  <div>
                    <span>Kompüter bacarıqları</span>
                    <strong>
                      {detailValue(selected.computerSkills)}
                    </strong>
                  </div>

                  <div>
                    <span>Təcrübə</span>
                    <strong>
                      {detailValue(selected.experience)}
                    </strong>
                  </div>

                  <div className="admin-detail-full">
                    <span>Gözləntilər</span>
                    <strong>
                      {detailValue(selected.expectations)}
                    </strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong>
                      {getStatusInfo(selected.status).label}
                    </strong>
                  </div>
                </div>

                <div
                  className="admin-form-group"
                  style={{ marginTop: 20 }}
                >
                  <label htmlFor="application-status">
                    Müraciətin statusunu dəyiş
                  </label>

                  <select
                    id="application-status"
                    className="admin-select"
                    value={selectedStatus}
                    onChange={(e) => {
                      setSelectedStatus(e.target.value);
                      setSuccess("");
                      setError("");
                    }}
                    disabled={updatingStatus}
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                {success && (
                  <p
                    style={{
                      color: "#16803c",
                      marginTop: 12,
                    }}
                  >
                    {success}
                  </p>
                )}

                {error && (
                  <p
                    style={{
                      color: "#dc2626",
                      marginTop: 12,
                    }}
                  >
                    {error}
                  </p>
                )}

                <div
                  className="admin-form-group"
                  style={{ marginTop: 20 }}
                >
                  <label>Komandalar</label>

                  <select className="admin-select" disabled>
                    <option>
                      {teams.length > 0
                        ? "Komanda təyinatı aktiv könüllü mərhələsində edilir"
                        : "Komanda tapılmadı"}
                    </option>
                  </select>
                </div>
              </>
            )}

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-btn admin-btn-secondary"
                onClick={closeDetails}
                disabled={updatingStatus}
              >
                Bağla
              </button>

              {!detailLoading && (
                <button
                  type="button"
                  className="admin-btn admin-primary-btn"
                  onClick={handleStatusUpdate}
                  disabled={
                    updatingStatus ||
                    selectedStatus ===
                      getStatusInfo(selected.status).label
                  }
                >
                  <Save size={16} />

                  {updatingStatus
                    ? "Yadda saxlanılır..."
                    : "Yadda saxla"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminApplications;
