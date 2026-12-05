
import React from "react";
import { Plus, X } from "lucide-react";

function TeamFormModal({
  isOpen,
  teamName,
  setTeamName,
  savingTeam,
  onClose,
  onSubmit,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="admin-volunteer-modal-overlay"
      onClick={onClose}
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
            onClick={onClose}
            aria-label="Modalı bağla"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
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
              onClick={onClose}
              disabled={savingTeam}
            >
              Ləğv et
            </button>

            <button
              type="submit"
              className="admin-primary-btn"
              disabled={savingTeam}
            >
              <Plus size={18} />
              {savingTeam ? "Yaradılır..." : "Komanda yarat"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TeamFormModal;