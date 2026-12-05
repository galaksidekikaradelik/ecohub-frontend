
import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Trash2,
  X,
  RefreshCw,
} from "lucide-react";

import api from "../../api/axiosInstance";
import {
  getVolunteers,
} from "../../services/volunteerService";

function AdminTeams() {
  const [teams, setTeams] = useState([]);
  const [volunteers, setVolunteers] = useState([]);

  const [deletingTeam, setDeletingTeam] = useState(null);

  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  // Backend cavabından siyahı əldə etmək
  const normalizeList = (data) => {
    if (Array.isArray(data)) return data;

    return (
      data?.content ||
      data?.data ||
      data?.teams ||
      data?.volunteers ||
      []
    );
  };

  // Komanda məlumatlarını standartlaşdırmaq
  const normalizeTeams = (data) => {
    return normalizeList(data).map((team, index) => {
      if (typeof team === "string") {
        return {
          id: team,
          name: team,
        };
      }

      return {
        ...team,
        id: team.id ?? team.teamId ?? index,
        name: team.name ?? team.teamName ?? "Adsız komanda",
      };
    });
  };

  // Backend-dən komandaları və könüllüləri gətirmək
  const refreshData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [teamsResult, volunteersResult] = await Promise.allSettled([
        api.get("/admin/teams"),
        getVolunteers(),
      ]);

      if (teamsResult.status === "fulfilled") {
        setTeams(normalizeTeams(teamsResult.value.data));
      } else {
        console.error(
          "Komandalar yüklənmədi:",
          teamsResult.reason
        );

        setError(
          teamsResult.reason?.response?.data?.message ||
            "Komandaları yükləmək mümkün olmadı."
        );
      }

      if (volunteersResult.status === "fulfilled") {
        setVolunteers(normalizeList(volunteersResult.value));
      } else {
        console.error(
          "Könüllülər yüklənmədi:",
          volunteersResult.reason
        );

        setVolunteers([]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Komandaya aid aktiv könüllüləri tapmaq
  const getActiveMembers = (teamName) => {
    return volunteers.filter((volunteer) => {
      const volunteerTeam =
        typeof volunteer.team === "object"
          ? volunteer.team?.name
          : volunteer.team;

      const team =
        volunteerTeam ||
        volunteer.teamName ||
        "";

      const isActive =
        volunteer.status?.toLowerCase() !== "completed" &&
        volunteer.completed !== true &&
        volunteer.active !== false;

      return team === teamName && isActive;
    });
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
    if (deleting) return;
    setDeletingTeam(null);
  };

  // Komandanı backend-dən silmək
  const handleDeleteTeam = async () => {
    if (!deletingTeam) return;

    setDeleting(true);

    try {
      await api.delete(
        `/admin/teams/${encodeURIComponent(deletingTeam.id)}`
      );

      setDeletingTeam(null);

      await refreshData();

      alert("Komanda uğurla silindi.");
    } catch (err) {
      console.error("Komanda silinmədi:", err);

      alert(
        err.response?.data?.message ||
          "Komandanı silmək mümkün olmadı."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Komandalar</h1>
        </div>

        <button
          type="button"
          className="admin-icon-btn"
          onClick={refreshData}
          disabled={loading}
          title="Yenilə"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {error && (
        <div className="admin-empty">
          {error}

          <button
            type="button"
            onClick={refreshData}
            style={{ marginLeft: 12 }}
          >
            Yenidən yoxla
          </button>
        </div>
      )}

      <div className="admin-team-grid">
        {loading ? (
          <div className="admin-empty">
            Komandalar yüklənir...
          </div>
        ) : (
          teams.map((team) => {
            const members = getActiveMembers(team.name);

            return (
              <div
                className="admin-team-card"
                key={team.id}
              >
                <Link
                  to={`/admin/teams/${encodeURIComponent(team.id)}`}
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
          })
        )}
      </div>

      {!loading && !error && teams.length === 0 && (
        <div className="admin-empty">
          Hələ heç bir komanda yaradılmayıb.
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
                  siyahıdan silinəcək.
                </p>
              </div>

              <button
                type="button"
                className="admin-volunteer-modal-close"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                <X size={21} />
              </button>
            </div>

            <div className="admin-volunteer-modal-footer">
              <button
                type="button"
                className="admin-volunteer-cancel-btn"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Ləğv et
              </button>

              <button
                type="button"
                className="admin-team-confirm-delete"
                onClick={handleDeleteTeam}
                disabled={deleting}
              >
                <Trash2 size={17} />
                {deleting ? "Silinir..." : "Bəli, sil"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminTeams;
