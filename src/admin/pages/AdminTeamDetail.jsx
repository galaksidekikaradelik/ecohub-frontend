import { useEffect, useMemo, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Trophy, Crown, CalendarDays } from "lucide-react";

import api from "../../api/axiosInstance";
import { getVolunteers } from "../../services/volunteerService";

import {
  getAttendance,
  setManualAttendance,
  getWeekDates,
  dateKey,
  getTeamWeeklyArchive,
  saveWeekSnapshot,
} from "../data/volunteerStorage";

const weekdays = [
  "Bazar ertəsi",
  "Çərşənbə axşamı",
  "Çərşənbə",
  "Cümə axşamı",
  "Cümə",
  "Şənbə",
  "Bazar",
];

const parseDate = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const isPresent = (record) => {
  if (record === true) return true;
  if (!record || typeof record !== "object") return false;

  return Boolean(
    record.present ||
      (Array.isArray(record.sessions) && record.sessions.length > 0)
  );
};

const formatDate = (date) => {
  const parsed = typeof date === "string" ? parseDate(date) : date;

  return parsed.toLocaleDateString("az-AZ", {
    day: "2-digit",
    month: "2-digit",
  });
};

const formatWeekRange = (start, end) =>
  `${formatDate(start)} – ${formatDate(end)}`;

const normalizeList = (data) => {
  if (Array.isArray(data)) return data;

  const list =
    data?.content ||
    data?.data ||
    data?.volunteers ||
    data?.members ||
    [];

  return Array.isArray(list) ? list : [];
};

const getTeamName = (data) => {
  const team = data?.data || data?.team || data;

  return (
    team?.name ||
    team?.teamName ||
    team?.team?.name ||
    ""
  );
};

// Könüllünün adını müxtəlif backend formatlarından götürür.
const getVolunteerName = (volunteer) => {
  if (!volunteer) return "Adsız könüllü";

  const fullName =
    volunteer.name ||
    volunteer.fullName ||
    volunteer.volunteerName ||
    volunteer.displayName;

  if (fullName) return fullName;

  const firstName =
    volunteer.firstName ||
    volunteer.firstname ||
    volunteer.first_name ||
    "";

  const lastName =
    volunteer.lastName ||
    volunteer.lastname ||
    volunteer.last_name ||
    "";

  const combinedName = [firstName, lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return combinedName || "Adsız könüllü";
};

const getVolunteerTeam = (volunteer) => {
  const assignedTeam = volunteer?.team;

  if (typeof assignedTeam === "object" && assignedTeam !== null) {
    return {
      id:
        assignedTeam.id ??
        assignedTeam.teamId ??
        assignedTeam.team_id,
      name: assignedTeam.name ?? assignedTeam.teamName ?? "",
    };
  }

  return {
    id: volunteer?.teamId ?? volunteer?.team_id,
    name: assignedTeam || volunteer?.teamName || "",
  };
};

function AdminTeamDetail() {
  const { teamId } = useParams();

  const [team, setTeam] = useState(null);
  const [volunteers, setVolunteers] = useState([]);
  const [attendance, setAttendance] = useState(getAttendance);
  const [archive, setArchive] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const currentWeekDates = useMemo(
    () => getWeekDates(new Date()),
    []
  );

  const currentWeekStart = dateKey(currentWeekDates[0]);
  const currentWeekEnd = dateKey(currentWeekDates[6]);

  const [selectedWeek, setSelectedWeek] = useState(currentWeekStart);

  const teamName = team?.name || "";

  // Komanda və könüllüləri backend-dən yüklə.
  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [teamResult, volunteersResult] = await Promise.all([
        api.get(`/admin/teams/${encodeURIComponent(teamId)}`),
        getVolunteers(),
      ]);

      const teamData = teamResult.data;
      const normalizedTeam =
        teamData?.data || teamData?.team || teamData;

      const name = getTeamName(teamData);

      if (!name) {
        throw new Error("Backend cavabında komanda adı tapılmadı.");
      }

      setTeam({
        ...normalizedTeam,
        id: normalizedTeam?.id ?? normalizedTeam?.teamId ?? teamId,
        name,
      });

      setVolunteers(normalizeList(volunteersResult));
      setAttendance(getAttendance());
    } catch (err) {
      console.error("Komanda məlumatları yüklənmədi:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Komanda məlumatlarını yükləmək mümkün olmadı."
      );
    } finally {
      setLoading(false);
    }
  }, [teamId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Komanda adı məlum olduqdan sonra lokal arxivi yüklə.
  useEffect(() => {
    if (!teamName) return;

    saveWeekSnapshot(teamName, new Date());
    setArchive(getTeamWeeklyArchive(teamName));
  }, [teamName]);

  const refreshArchive = () => {
    if (teamName) {
      setArchive(getTeamWeeklyArchive(teamName));
    }
  };

  // Cari həftənin tarixləri.
  const currentWeek = useMemo(
    () => currentWeekDates.map((date) => new Date(date)),
    [currentWeekDates]
  );

  const selectedSnapshot = archive.find(
    (item) => item.weekStart === selectedWeek
  );

  const isCurrentWeek = selectedWeek === currentWeekStart;

  // Seçilmiş həftənin tarixləri.
  const weekDates = useMemo(() => {
    if (isCurrentWeek) return currentWeek;

    const start = parseDate(selectedWeek);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [selectedWeek, isCurrentWeek, currentWeek]);

  const weekEnd = dateKey(weekDates[6]);

  // Cari həftənin aktiv üzvləri.
  const activeMembers = useMemo(() => {
    const backendMembers = Array.isArray(team?.members)
      ? team.members
      : [];

    const source =
      volunteers.length > 0 ? volunteers : backendMembers;

    return source.filter((volunteer) => {
      const volunteerTeam = getVolunteerTeam(volunteer);

      const matchesTeam =
        String(volunteerTeam.id) === String(teamId) ||
        volunteerTeam.name === teamName;

      const status = String(volunteer.status || "").toLowerCase();

      const isActive =
        volunteer.active !== false &&
        volunteer.completed !== true &&
        status !== "completed";

      return matchesTeam && isActive;
    });
  }, [volunteers, team, teamId, teamName]);

  // Tarixi həftənin arxivdə saxlanılmış üzvləri.
  const historicalMembers = selectedSnapshot?.members || [];

  const members = isCurrentWeek
    ? activeMembers
    : historicalMembers;

  // Team Leader-ləri yuxarı yerləşdir.
  const sortedMembers = [...members].sort(
    (a, b) =>
      Number(Boolean(b.isTeamLeader)) -
      Number(Boolean(a.isTeamLeader))
  );

  // Davamiyyət məlumatlarını hesabla.
  const attendanceCounts = sortedMembers.map((member) => {
    const count = isCurrentWeek
      ? weekDates.filter((date) => {
          const key = dateKey(date);
          return isPresent(attendance[key]?.[member.id]);
        }).length
      : member.attendanceCount || 0;

    return {
      ...member,
      count,
    };
  });

  // Team Leader-lər həftənin könüllüsü ola bilməz.
  const eligibleMembers = attendanceCounts.filter(
    (member) =>
      !member.isTeamLeader &&
      String(member.status || "").toLowerCase() !== "completed"
  );

  const highest = Math.max(
    0,
    ...eligibleMembers.map((member) => member.count)
  );

  const winners = isCurrentWeek
    ? highest > 0
      ? eligibleMembers.filter(
          (member) => member.count === highest
        )
      : []
    : selectedSnapshot?.winners || [];

  // Davamiyyət dəyişdirilməsi (hazırda lokal yaddaşda).
  const toggleAttendance = (volunteerId, date) => {
    if (!isCurrentWeek) return;

    const key = dateKey(date);
    const currentRecord = attendance[key]?.[volunteerId];
    const nextValue = !isPresent(currentRecord);

    setManualAttendance(volunteerId, date, nextValue);
    setAttendance(getAttendance());
    refreshArchive();
  };

  // QR ilə qeydə alınmış sessiyaların vaxtları.
  const getSessionTimes = (volunteerId, date) => {
    const record = attendance[dateKey(date)]?.[volunteerId];

    if (!record || typeof record !== "object") return [];

    return (record.sessions || []).map((session) => ({
      checkIn:
        session.checkInDisplay ||
        (session.checkIn
          ? new Date(session.checkIn).toLocaleTimeString("az-AZ", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : null),

      checkOut:
        session.checkOutDisplay ||
        (session.checkOut
          ? new Date(session.checkOut).toLocaleTimeString("az-AZ", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : null),
    }));
  };

  if (loading) {
    return (
      <section>
        <div className="admin-page-heading">
          <div>
            <Link to="/admin/teams" className="admin-back-link">
              <ArrowLeft size={17} />
              Komandalara qayıt
            </Link>

            <h1>Komanda yüklənir...</h1>
          </div>
        </div>
      </section>
    );
  }

  if (error || !team) {
    return (
      <section>
        <div className="admin-page-heading">
          <div>
            <Link to="/admin/teams" className="admin-back-link">
              <ArrowLeft size={17} />
              Komandalara qayıt
            </Link>

            <h1>Komanda məlumatları yüklənmədi</h1>

            <p>{error || "Bu komanda tapılmadı."}</p>

            <button
              type="button"
              className="admin-primary-btn"
              onClick={loadData}
              style={{ marginTop: "15px" }}
            >
              Yenidən yoxla
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      {/* Səhifə başlığı */}
      <div className="admin-page-heading">
        <div>
          <Link to="/admin/teams" className="admin-back-link">
            <ArrowLeft size={17} />
            Komandalara qayıt
          </Link>

          <h1>{teamName}</h1>
        </div>
      </div>

      {/* Həftə seçimi */}
      <div className="admin-card" style={{ marginBottom: "20px" }}>
        <div
          className="admin-section-heading"
          style={{ marginBottom: "12px" }}
        >
          <div>
            <h3>Həftəlik arxiv</h3>
            <p>Əvvəlki həftələrin davamiyyətinə bax</p>
          </div>

          <CalendarDays size={22} />
        </div>

        <select
          className="admin-select"
          style={{ maxWidth: "320px" }}
          value={selectedWeek}
          onChange={(e) => setSelectedWeek(e.target.value)}
        >
          <option value={currentWeekStart}>
            Cari həftə ({formatWeekRange(currentWeekStart, currentWeekEnd)})
          </option>

          {archive
            .filter((item) => item.weekStart !== currentWeekStart)
            .map((item) => (
              <option key={item.weekStart} value={item.weekStart}>
                {formatWeekRange(item.weekStart, item.weekEnd)}
              </option>
            ))}
        </select>
      </div>

      {/* Həftənin könüllüsü */}
      <div className="admin-card admin-team-winner">
        <div className="admin-winner-icon">
          <Trophy size={26} />
        </div>

        <div>
          <span>Həftənin könüllüsü</span>

          {winners.length > 0 ? (
            <div className="admin-winner-names">
              {winners.map((winner, index) => (
                <strong key={winner.id ?? index}>
                  {getVolunteerName(winner)}
                </strong>
              ))}
            </div>
          ) : (
            <strong>Hələ nəticə yoxdur</strong>
          )}

          <small>
            {formatWeekRange(selectedWeek, weekEnd)} ·{" "}
            {highest > 0
              ? `${highest}/7 gün iştirak`
              : "Davamiyyət gözlənilir"}
          </small>
        </div>
      </div>

      {/* Həftəlik davamiyyət */}
      <div className="admin-card">
        <div className="admin-section-heading">
          <div>
            <h3>Həftəlik davamiyyət</h3>

            <p>
              {isCurrentWeek
                ? "Davamiyyəti checkbox vasitəsilə qeyd edə bilərsən."
                : "Bu məlumatlar arxivdən göstərilir."}
            </p>
          </div>

          <span className="admin-muted-text">
            {formatWeekRange(selectedWeek, weekEnd)}
          </span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table admin-attendance-table">
            <thead>
              <tr>
                <th>Könüllü</th>

                {weekDates.map((date, index) => (
                  <th key={index}>
                    {weekdays[index]}
                    <br />
                    <small>{formatDate(date)}</small>
                  </th>
                ))}

                <th>Cəmi</th>
              </tr>
            </thead>

            <tbody>
              {attendanceCounts.map((member, memberIndex) => {
                const memberName = getVolunteerName(member);

                return (
                  <tr key={member.id ?? memberIndex}>
                    <td>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "7px",
                        }}
                      >
                        {member.isTeamLeader && (
                          <Crown
                            size={16}
                            color="#D49B25"
                            title="Team Leader"
                          />
                        )}

                        <span>{memberName}</span>
                      </div>
                    </td>

                    {weekDates.map((date, index) => {
                      const checked = isCurrentWeek
                        ? isPresent(
                            attendance[dateKey(date)]?.[member.id]
                          )
                        : (member.attendedDates || []).includes(
                            dateKey(date)
                          );

                      const sessions = isCurrentWeek
                        ? getSessionTimes(member.id, date)
                        : [];

                      return (
                        <td key={index}>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={!isCurrentWeek}
                              onChange={() =>
                                toggleAttendance(member.id, date)
                              }
                              aria-label={`${memberName}, ${weekdays[index]}`}
                            />

                            {sessions.map((session, sessionIndex) => (
                              <small
                                key={sessionIndex}
                                style={{
                                  fontSize: "10px",
                                  whiteSpace: "nowrap",
                                  color: "#52705D",
                                }}
                              >
                                {session.checkIn || "—"} –{" "}
                                {session.checkOut || "Açıq"}
                              </small>
                            ))}
                          </div>
                        </td>
                      );
                    })}

                    <td>
                      <strong>{member.count}/7</strong>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {members.length === 0 && (
            <div className="admin-empty">
              Bu komandada göstəriləcək könüllü yoxdur.
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            marginTop: "18px",
            fontSize: "13px",
            color: "#52705D",
          }}
        >
          <span>
            <Crown
              size={14}
              color="#D49B25"
              style={{
                verticalAlign: "middle",
                marginRight: "5px",
              }}
            />
            Team Leader
          </span>

          <span>
            <input
              type="checkbox"
              checked
              readOnly
              style={{
                verticalAlign: "middle",
                marginRight: "5px",
              }}
            />
            İştirak edib
          </span>
        </div>
      </div>
    </section>
  );
}

export default AdminTeamDetail;