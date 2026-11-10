
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  ArrowRight,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import {
  getVolunteers,
  getTeams,
  updateTeam,
  deleteTeam,
} from "../data/volunteerStorage";

function AdminTeams() {
  const [teams, setTeams] = useState(getTeams);
  const [volunteers, setVolunteers] = useState(getVolunteers);

  const [editingTeam, setEditingTeam] = useState(null);
  const [teamName, setTeamName] = useState("");
  const [deletingTeam, setDeletingTeam] = useState(null);

  // Məlumatları yenilə
  const refreshData = () => {
    setTeams(getTeams());
    setVolunteers(getVolunteers());
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Redaktə modalını aç
  const openEditModal = (team) => {
    setEditingTeam(team);
    setTeamName(team);
  };

  // Redaktə modalını bağla
  const closeEditModal = () => {
    setEditingTeam(null);
    setTeamName("");
  };

  // Komandanın adını dəyiş
  const handleUpdateTeam = (e) => {
    e.preventDefault();

    const newName = teamName.trim();

    if (!newName) {
      alert("Komanda adı boş ola bilməz.");
      return;
    }

    if (newName === editingTeam) {
      closeEditModal();
      return;
    }

    const success = updateTeam(editingTeam, newName);

    if (!success) {
      alert("Bu adda komanda artıq mövcuddur.");
      return;
    }

    closeEditModal();
    refreshData();

    alert("Komandanın adı uğurla dəyişdirildi.");
  };

  // Silmə modalını aç
  const openDeleteModal = (team) => {
    const members = getVolunteers().filter(
      (item) =>
        item.team === team &&
        item.active &&
        !item.completed
    );

    if (members.length > 0) {
      alert(
        `Bu komandada ${members.length} aktiv könüllü var. Əvvəlcə onları başqa komandaya keçirməlisən.`
      );
      return;
    }

    setDeletingTeam(team);
  };

  // Silmə modalını bağla
  const closeDeleteModal = () => {
    setDeletingTeam(null);
  };

  // Komandanı sil
  const handleDeleteTeam = () => {
    if (!deletingTeam) return;

    const success = deleteTeam(deletingTeam);

    if (!success) {
      alert(
        "Komanda silinə bilmədi. Aktiv könüllüləri başqa komandaya keçirdiyinə əmin ol."
      );

      closeDeleteModal();
      refreshData();
      return;
    }

    closeDeleteModal();
    refreshData();
  };

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Komandalar</h1>
        </div>
      </div>

      <div className="admin-team-grid">
        {teams.map((team) => {
          const members = volunteers.filter(
            (item) =>
              item.team === team &&
              item.active &&
              !item.completed
          );

          return (
            <div className="admin-team-card" key={team}>
              {/* Komanda səhifəsinə keçid */}
              <Link
                to={`/admin/teams/${encodeURIComponent(team)}`}
                className="admin-team-card-main"
              >
                <div className="admin-team-icon">
                  <Users size={25} />
                </div>

                <div className="admin-team-card-info">
                  <h3>{team}</h3>
                  <p>{members.length} aktiv könüllü</p>
                </div>

                
              </Link>

              {/* Redaktə və silmə düymələri */}
              <div className="admin-team-card-actions">
                <button
                  type="button"
                  className="admin-team-edit-btn"
                  onClick={() => openEditModal(team)}
                  title="Redaktə et"
                  aria-label={`${team} redaktə et`}
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  className="admin-team-delete-btn"
                  onClick={() => openDeleteModal(team)}
                  title="Sil"
                  aria-label={`${team} sil`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {teams.length === 0 && (
        <div className="admin-empty">
          Hələ heç bir komanda yaradılmayıb.
        </div>
      )}

      {/* Komandanı redaktə modalı */}
      {editingTeam !== null && (
        <div
          className="admin-volunteer-modal-overlay"
          onClick={closeEditModal}
        >
          <div
            className="admin-volunteer-modal admin-team-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-volunteer-modal-header">
              <div>
                <h2>Komandanı redaktə et</h2>
                <p>Komandanın yeni adını daxil et.</p>
              </div>

              <button
                type="button"
                className="admin-volunteer-modal-close"
                onClick={closeEditModal}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleUpdateTeam}>
              <div className="admin-volunteer-modal-body">
                <div className="admin-form-group">
                  <label htmlFor="edit-team-name">
                    Komandanın adı <span>*</span>
                  </label>

                  <input
                    id="edit-team-name"
                    className="admin-input"
                    type="text"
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
                  onClick={closeEditModal}
                >
                  Ləğv et
                </button>

                <button
                  type="submit"
                  className="admin-primary-btn"
                >
                  Yadda saxla
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Komandanı silmə modalı */}
      {deletingTeam !== null && (
        <div
          className="admin-volunteer-modal-overlay"
          onClick={closeDeleteModal}
        >
          <div
            className="admin-volunteer-modal admin-team-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-volunteer-modal-header">
              <div>
                <h2>Komandanı silmək istəyirsən?</h2>
                <p>
                  <strong>{deletingTeam}</strong> komandası
                  siyahıdan silinəcək. Davamiyyət tarixçəsi
                  saxlanılacaq.
                </p>
              </div>

              <button
                type="button"
                className="admin-volunteer-modal-close"
                onClick={closeDeleteModal}
              >
                <X size={21} />
              </button>
            </div>

            <div className="admin-volunteer-modal-footer">
              <button
                type="button"
                className="admin-volunteer-cancel-btn"
                onClick={closeDeleteModal}
              >
                Ləğv et
              </button>

              <button
                type="button"
                className="admin-team-confirm-delete"
                onClick={handleDeleteTeam}
              >
                <Trash2 size={17} />
                Bəli, sil
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminTeams;
