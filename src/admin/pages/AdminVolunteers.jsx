
import React, { useState } from "react";
import {
  Search,
  Users,
  CheckCircle,
  Plus,
  X,
  Crown,
} from "lucide-react";

import {
  getVolunteers,
  saveVolunteers,
  completeVolunteer,
  getTeams,
  createTeam,
  updateVolunteerTeam,
  updateVolunteerLeader,
} from "../data/volunteerStorage";

// Həm köhnə string, həm də yeni object formatlı komandalarla uyğunluq
const normalizeTeams = (items = []) =>
  items.map((team) =>
    typeof team === "string"
      ? { id: team, name: team }
      : team
  );

function AdminVolunteers() {
  const [volunteers, setVolunteers] = useState(getVolunteers);
  const [teams, setTeams] = useState(() => normalizeTeams(getTeams()));

  const [search, setSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState("Hamısı");

  // Modal vəziyyətləri
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);

  // Yeni könüllü formu
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  // Yeni komanda formu
  const [teamName, setTeamName] = useState("");

  // Məlumatları yeniləmək
  const refreshData = () => {
    setVolunteers(getVolunteers());
    setTeams(normalizeTeams(getTeams()));
  };

  // Könüllü form məlumatlarını dəyişmək
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Könüllü modalını bağlamaq
  const closeVolunteerModal = () => {
    setIsVolunteerModalOpen(false);

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    });
  };

  // Komanda modalını bağlamaq
  const closeTeamModal = () => {
    setIsTeamModalOpen(false);
    setTeamName("");
  };

  // Yeni könüllü əlavə etmək
  const handleAddVolunteer = (e) => {
    e.preventDefault();

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();

    if (!firstName || !lastName || !email || !phone) {
      alert("Bütün xanaları doldurmaq lazımdır.");
      return;
    }

    const fullName = `${firstName} ${lastName}`;

    const existingEmail = getVolunteers().some(
      (volunteer) =>
        volunteer.email?.toLowerCase() === email.toLowerCase()
    );

    if (existingEmail) {
      alert("Bu e-poçt ünvanı ilə könüllü artıq mövcuddur.");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);

    const newVolunteer = {
      id: `volunteer-${Date.now()}`,
      name: fullName,
      firstName,
      lastName,
      email,
      phone,
      team: "",
      acceptedAt: today,
      acceptedDate: today,
      status: "active",
      education: "",
      institution: "",
      specialty: "",
      languages: "",
      interests: "",
      address: "",
      active: true,
      completed: false,
      isTeamLeader: false,
    };

    const updatedVolunteers = [
      ...getVolunteers(),
      newVolunteer,
    ];

    saveVolunteers(updatedVolunteers);
    setVolunteers(updatedVolunteers);

    closeVolunteerModal();

    alert(
      `${fullName} könüllülərə əlavə edildi. İndi cədvəldən komanda təyin edə bilərsən.`
    );
  };

  // Yeni komanda yaratmaq
  const handleCreateTeam = (e) => {
    e.preventDefault();

    const name = teamName.trim();

    if (!name) {
      alert("Komanda adı boş ola bilməz.");
      return;
    }

    const result = createTeam(name);

    // Yeni storage formatı: { success, team }
    // Köhnə formatla da uyğunluq saxlanılır.
    const success =
      typeof result === "object"
        ? result.success
        : Boolean(result);

    if (!success) {
      alert(
        result?.message || "Bu adda komanda artıq mövcuddur."
      );
      return;
    }

    setTeams(normalizeTeams(getTeams()));
    closeTeamModal();

    alert(`${name} komandası uğurla yaradıldı.`);
  };

  // Könüllünün komandasını dəyişmək
  const handleTeamChange = (id, newTeam) => {
    updateVolunteerTeam(id, newTeam);
    setVolunteers(getVolunteers());
  };

  // Team Leader statusunu dəyişmək
  const handleLeaderChange = (id, checked) => {
    updateVolunteerLeader(id, checked);
    setVolunteers(getVolunteers());
  };

  // Könüllünün fəaliyyətini bitirmək
  const finishVolunteer = (id) => {
    const confirmed = window.confirm(
      "Bu könüllünün fəaliyyətini bitirdiyini təsdiqləyirsən? O, ümumi siyahıdan çıxarılaraq Sertifikatlar bölməsinə keçiriləcək."
    );

    if (!confirmed) return;

    completeVolunteer(id);
    setVolunteers(getVolunteers());
  };

  // Yalnız aktiv könüllülər
  const activeVolunteers = volunteers.filter(
    (item) =>
      item.active !== false &&
      !item.completed &&
      item.status !== "completed"
  );

  // Axtarış və komanda filtri
  const filtered = activeVolunteers.filter((item) => {
    const matchesName = (item.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesTeam =
      teamFilter === "Hamısı" || item.team === teamFilter;

    return matchesName && matchesTeam;
  });

  // Team Leader-ləri cədvəldə əvvəl göstər
  const sortedVolunteers = [...filtered].sort(
    (a, b) =>
      Number(Boolean(b.isTeamLeader)) -
      Number(Boolean(a.isTeamLeader))
  );

  const leaderCount = activeVolunteers.filter(
    (item) => item.isTeamLeader
  ).length;

  return (
    <section>
      {/* Səhifə başlığı */}
      <div className="admin-page-heading">
        <div>
          <h1>Könüllülər</h1>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            className="admin-primary-btn"
            type="button"
            onClick={() => setIsTeamModalOpen(true)}
          >
            <Plus size={18} />
            Yeni komanda yarat
          </button>

          <button
            className="admin-primary-btn"
            type="button"
            onClick={() => setIsVolunteerModalOpen(true)}
          >
            <Plus size={18} />
            Könüllü əlavə et
          </button>
        </div>
      </div>

      {/* Statistikalar */}
      <div className="admin-stat-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <Users />
          </div>
          <span>Aktiv könüllülər</span>
          <strong>{activeVolunteers.length}</strong>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <CheckCircle />
          </div>
          <span>Ümumi komandalar</span>
          <strong>{teams.length}</strong>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <Crown />
          </div>
          <span>Team Leader-lər</span>
          <strong>{leaderCount}</strong>
        </div>
      </div>

      {/* Könüllülər cədvəli */}
      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />

            <input
              className="admin-input"
              placeholder="Könüllü axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="admin-select"
            value={teamFilter}
            onChange={(e) => setTeamFilter(e.target.value)}
          >
            <option value="Hamısı">Bütün komandalar</option>

            {teams.map((team) => (
              <option key={team.id} value={team.name}>
                {team.name}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ad soyad</th>
                <th>E-poçt</th>
                <th>Telefon</th>
                <th>Komanda</th>
                <th>Team Leader</th>
                <th>Qəbul tarixi</th>
                <th>Aktivlik</th>
                <th>Fəaliyyətini bitirib?</th>
              </tr>
            </thead>

            <tbody>
              {sortedVolunteers.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                      {item.name}

                      {item.isTeamLeader && (
                        <Crown
                          size={16}
                          color="#D49B25"
                          title="Team Leader"
                        />
                      )}
                    </div>
                  </td>

                  <td>{item.email}</td>
                  <td>{item.phone}</td>

                  <td>
                    <select
                      className="admin-select"
                      value={item.team || ""}
                      onChange={(e) =>
                        handleTeamChange(item.id, e.target.value)
                      }
                    >
                      <option value="">Komanda seç</option>

                      {teams.map((team) => (
                        <option key={team.id} value={team.name}>
                          {team.name}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <label
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "7px",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(item.isTeamLeader)}
                        onChange={(e) =>
                          handleLeaderChange(item.id, e.target.checked)
                        }
                        aria-label={`${item.name} Team Leader statusu`}
                      />

                      <span>
                        {item.isTeamLeader ? "Bəli" : "Xeyr"}
                      </span>
                    </label>
                  </td>

                  <td>
                    {item.acceptedDate || item.acceptedAt || "—"}
                  </td>

                  <td>
                    <span className="admin-status admin-status-accepted">
                      Aktiv
                    </span>
                  </td>

                  <td>
                    <input
                      type="checkbox"
                      checked={false}
                      onChange={() => finishVolunteer(item.id)}
                      aria-label={`${item.name} fəaliyyətini bitirib`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {sortedVolunteers.length === 0 && (
            <div className="admin-empty">
              {activeVolunteers.length === 0
                ? "Hazırda aktiv könüllü yoxdur."
                : "Axtarışa uyğun könüllü tapılmadı."}
            </div>
          )}
        </div>
      </div>

      {/* Yeni könüllü modalı */}
      {isVolunteerModalOpen && (
        <div
          className="admin-volunteer-modal-overlay"
          onClick={closeVolunteerModal}
        >
          <div
            className="admin-volunteer-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-volunteer-modal-header">
              <div>
                <h2>Yeni könüllü əlavə et</h2>
                <p>Könüllünün şəxsi məlumatlarını daxil et.</p>
              </div>

              <button
                type="button"
                className="admin-volunteer-modal-close"
                onClick={closeVolunteerModal}
                aria-label="Modalı bağla"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleAddVolunteer}>
              <div className="admin-volunteer-modal-body">
                <div className="admin-volunteer-form-grid">
                  <div className="admin-form-group">
                    <label htmlFor="volunteer-first-name">
                      Ad <span>*</span>
                    </label>

                    <input
                      id="volunteer-first-name"
                      className="admin-input"
                      type="text"
                      name="firstName"
                      placeholder="Adı daxil et"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="admin-form-group">
                    <label htmlFor="volunteer-last-name">
                      Soyad <span>*</span>
                    </label>

                    <input
                      id="volunteer-last-name"
                      className="admin-input"
                      type="text"
                      name="lastName"
                      placeholder="Soyadı daxil et"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="admin-form-group admin-form-full">
                    <label htmlFor="volunteer-email">
                      E-poçt ünvanı <span>*</span>
                    </label>

                    <input
                      id="volunteer-email"
                      className="admin-input"
                      type="email"
                      name="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="admin-form-group admin-form-full">
                    <label htmlFor="volunteer-phone">
                      Telefon nömrəsi <span>*</span>
                    </label>

                    <input
                      id="volunteer-phone"
                      className="admin-input"
                      type="tel"
                      name="phone"
                      placeholder="+994 XX XXX XX XX"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="admin-volunteer-modal-footer">
                <button
                  type="button"
                  className="admin-volunteer-cancel-btn"
                  onClick={closeVolunteerModal}
                >
                  Ləğv et
                </button>

                <button type="submit" className="admin-primary-btn">
                  <Plus size={18} />
                  Könüllü əlavə et
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Yeni komanda modalı */}
      {isTeamModalOpen && (
        <div
          className="admin-volunteer-modal-overlay"
          onClick={closeTeamModal}
        >
          <div
            className="admin-volunteer-modal admin-team-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-volunteer-modal-header">
              <div>
                <h2>Yeni komanda yarat</h2>
                <p>Yeni komandanın adını daxil et.</p>
              </div>

              <button
                type="button"
                className="admin-volunteer-modal-close"
                onClick={closeTeamModal}
                aria-label="Modalı bağla"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleCreateTeam}>
              <div className="admin-volunteer-modal-body">
                <div className="admin-form-group">
                  <label htmlFor="new-team-name">
                    Komandanın adı <span>*</span>
                  </label>

                  <input
                    id="new-team-name"
                    className="admin-input"
                    type="text"
                    placeholder="Məsələn: Media komandası"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    autoFocus
                    required
                  />
                </div>
              </div>

              <div className="admin-volunteer-modal-footer">
                <button
                  type="button"
                  className="admin-volunteer-cancel-btn"
                  onClick={closeTeamModal}
                >
                  Ləğv et
                </button>

                <button type="submit" className="admin-primary-btn">
                  <Plus size={18} />
                  Komanda yarat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminVolunteers;
