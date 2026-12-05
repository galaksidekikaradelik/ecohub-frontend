
import React from "react";
import { Crown, Pencil, Trash2 } from "lucide-react";

import {
  getVolunteerName,
  getAcceptedDate,
  getVolunteerTeamId,
} from "../../utils/volunteerHelpers";

function VolunteersTable({
  volunteers,
  activeCount,
  loading,
  teams,
  updatingVolunteer,
  deletingVolunteer,
  onTeamChange,
  onTeamLeaderChange,
  onFinishActivity,
  onEdit,
  onDelete,
}) {
  return (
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
            <th>Əməliyyatlar</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="8">Könüllülər yüklənir...</td>
            </tr>
          ) : volunteers.length === 0 ? (
            <tr>
              <td colSpan="8">
                {activeCount === 0
                  ? "Hazırda aktiv könüllü yoxdur."
                  : "Axtarışa uyğun könüllü tapılmadı."}
              </td>
            </tr>
          ) : (
            volunteers.map((item) => {
              const isLeader = Boolean(
                item.isTeamLeader ?? item.teamLeader
              );

              const isUpdating = updatingVolunteer === item.id;
              const isDeleting = deletingVolunteer === item.id;

              return (
                <tr key={item.id}>
                  <td>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "7px",
                      }}
                    >
                      {getVolunteerName(item)}

                      {isLeader && (
                        <Crown
                          size={16}
                          color="#D49B25"
                          title="Team Leader"
                        />
                      )}
                    </div>
                  </td>

                  <td>{item.email || "—"}</td>
                  <td>{item.phone || item.phoneNumber || "—"}</td>

                  <td>
                    <select
                      className="admin-select"
                      value={String(getVolunteerTeamId(item))}
                      disabled={isUpdating || isDeleting}
                      onChange={(e) =>
                        onTeamChange(item.id, e.target.value)
                      }
                    >
                      <option value="">Komanda seç</option>

                      {teams.map((team) => (
                        <option
                          key={team.id}
                          value={String(team.id)}
                        >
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
                        gap: "8px",
                        cursor: isUpdating ? "wait" : "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isLeader}
                        disabled={isUpdating || isDeleting}
                        onChange={(e) =>
                          onTeamLeaderChange(item, e.target.checked)
                        }
                        aria-label={`${getVolunteerName(item)} Team Leader statusu`}
                      />

                      <span>{isLeader ? "Bəli" : "Xeyr"}</span>
                    </label>
                  </td>

                  <td>{getAcceptedDate(item)}</td>

                  <td>
                    <span className="admin-status admin-status-accepted">
                      Aktiv
                    </span>
                  </td>

                  <td>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "7px",
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        type="button"
                        className="admin-btn"
                        title="Redaktə et"
                        disabled={isUpdating || isDeleting}
                        onClick={() => onEdit(item)}
                      >
                        <Pencil size={15} />
                        Redaktə
                      </button>

                      <button
                        type="button"
                        className="admin-btn admin-btn-danger"
                        title="Sil"
                        disabled={isUpdating || isDeleting}
                        onClick={() => onDelete(item)}
                      >
                        <Trash2 size={15} />
                        {isDeleting ? "Silinir..." : "Sil"}
                      </button>

                      <button
                        type="button"
                        className="admin-btn admin-btn-danger"
                        disabled={isUpdating || isDeleting}
                        onClick={() => onFinishActivity(item)}
                      >
                        Fəaliyyəti bitir
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default VolunteersTable;
