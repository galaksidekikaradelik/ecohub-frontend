
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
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
  const [teams, setTeams] = useState([]);
  const [volunteers, setVolunteers] = useState([]);

  const [editingTeam, setEditingTeam] = useState(null);
  const [teamName, setTeamName] = useState("");
  const [deletingTeam, setDeletingTeam] = useState(null);

  const refreshData = () => {
    setTeams(getTeams());
    setVolunteers(getVolunteers());
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Aktiv könüllülər
  const getActiveMembers = (teamName) => {
    return volunteers.filter(
      (item) =>
        item.team === teamName &&
        item.status !== "completed"
    );
  };

  // Redaktə modalı
  const openEditModal = (team) => {
    setEditingTeam(team);
    setTeamName(team.name);
  };

  const closeEditModal = () => {
    setEditingTeam(null);
    setTeamName("");
  };

  // Komanda adını dəyiş
  const handleUpdateTeam = (e) => {
    e.preventDefault();

    if (!editingTeam) return;

    const newName = teamName.trim();

    if (!newName) {
      alert("Komanda adı boş ola bilməz.");
      return;
    }

    const result = updateTeam(editingTeam.id, newName);

    if (!result.success) {
      alert(result.message || "Komanda yenilənə bilmədi.");
      return;
    }

    closeEditModal();
    refreshData();
    alert("Komandanın adı uğurla dəyişdirildi.");
  };

  // Silmə modalı
  const openDeleteModal = (team) => {
    const members = getActiveMembers(team.name);

    if (members.length > 0) {
      alert(
        `Bu komandada ${members.length} aktiv könüllü var. Əvvəlcə onları başqa komandaya keçirməlisən.`
      );
      return;
    }

    setDeletingTeam(team);
  };

  const closeDeleteModal = () => {
    setDeletingTeam(null);
  };

  // Komandanı sil
  const handleDeleteTeam = () => {
    if (!deletingTeam) return;

    const result = deleteTeam(deletingTeam.id);

    if (!result.success) {
      alert(result.message || "Komanda silinə bilmədi.");
      closeDeleteModal();
      refreshData();
      return;
    }

    closeDeleteModal();
    refreshData();
    alert("Komanda uğurla silindi.");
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
          const members = getActiveMembers(team.name);

          return (
            <div className="admin-team-card" key={team.id}>
              <Link
                to={`/admin/teams/${encodeURIComponent(team.name)}`}
                className="admin-team-card-main"
              >
                <div className="admin-team-icon">
                  <Users size={25} />
                </div>

                <div className="admin-team-card-info">
                  <h3>{team.name}</h3>
                  <p>{members.length} aktiv könüllü</p>
                </div>
              </Link>

              <div className="admin-team-card-actions">
                <button
                  type="button"
                  className="admin-team-edit-btn"
                  onClick={() => openEditModal(team)}
                  title="Redaktə et"
                  aria-label={`${team.name} redaktə et`}
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  className="admin-team-delete-btn"
                  onClick={() => openDeleteModal(team)}
                  title="Sil"
                  aria-label={`${team.name} sil`}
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

      {/* REDAKTƏ MODALI */}
      {editingTeam && (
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

      {/* SİLMƏ MODALI */}
      {deletingTeam && (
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
                  <strong>{deletingTeam.name}</strong> komandası
                  siyahıdan silinəcək. Davamiyyət arxivi saxlanılacaq.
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
