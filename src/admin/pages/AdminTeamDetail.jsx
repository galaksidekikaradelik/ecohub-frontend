import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Trophy, Crown, CalendarDays } from "lucide-react";

import {
  getVolunteers,
  getTeams,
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

const normalizeTeams = (items = []) =>
  items.map((item) =>
    typeof item === "string" ? item : item.name
  );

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

function AdminTeamDetail() {
  const { teamId } = useParams();
  const team = decodeURIComponent(teamId);

  const [volunteers, setVolunteers] = useState(getVolunteers);
  const [attendance, setAttendance] = useState(getAttendance);
  const [archive, setArchive] = useState([]);

  const today = new Date();

  const currentWeekDates = useMemo(
    () => getWeekDates(today),
    []
  );

  const currentWeekStart = dateKey(currentWeekDates[0]);
  const currentWeekEnd = dateKey(currentWeekDates[6]);

  const [selectedWeek, setSelectedWeek] = useState(currentWeekStart);

  const teams = normalizeTeams(getTeams());
  const teamExists = teams.includes(team);

  // Arxiv məlumatlarını yenilə.
  // getTeamWeeklyArchive əvvəlki həftələrin snapshot-larını da yaradır.
  const refreshArchive = () => {
    setArchive(getTeamWeeklyArchive(team));
  };

  useEffect(() => {
    if (!teamExists) return;

    // Cari həftənin ilkin snapshot-u yaradılır.
    saveWeekSnapshot(team, new Date());

    // Keçmiş həftələrin arxivi yüklənir.
    setArchive(getTeamWeeklyArchive(team));

    setVolunteers(getVolunteers());
    setAttendance(getAttendance());
  }, [team, teamExists]);

  // Cari həftənin tarixləri.
  const currentWeek = useMemo(
    () =>
      currentWeekDates.map((date) => new Date(date)),
    [currentWeekStart]
  );

  // Seçilmiş həftə arxivdə varmı?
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
  }, [selectedWeek, isCurrentWeek, currentWeekStart]);

  const weekEnd = dateKey(weekDates[6]);

  // Cari həftədə aktiv könüllülər.
  const activeMembers = volunteers.filter(
    (item) =>
      item.team === team &&
      item.active !== false &&
      !item.completed &&
      item.status !== "completed"
  );

  // Tarixi həftədə arxivdə saxlanılmış üzvlər.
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
      member.status !== "completed"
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

  // Davamiyyət dəyişdirilməsi.
  const toggleAttendance = (volunteerId, date) => {
    if (!isCurrentWeek) return;

    const key = dateKey(date);
    const currentRecord = attendance[key]?.[volunteerId];
    const nextValue = !isPresent(currentRecord);

    setManualAttendance(volunteerId, date, nextValue);

    setAttendance(getAttendance());
    setVolunteers(getVolunteers());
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

  if (!teamExists) {
    return (
      <section>
        <div className="admin-page-heading">
          <div>
            <Link to="/admin/teams" className="admin-back-link">
              <ArrowLeft size={17} />
              Komandalara qayıt
            </Link>

            <h1>Komanda tapılmadı</h1>
            <p>
              Bu komanda silinmiş və ya adı dəyişdirilmiş ola bilər.
            </p>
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

          <h1>{team}</h1>
          <p>
            {isCurrentWeek
              ? "Cari həftənin davamiyyət məlumatları"
              : "Arxivdə saxlanılmış həftənin məlumatları"}
          </p>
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
              {winners.map((winner) => (
                <strong key={winner.id}>{winner.name}</strong>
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
              {attendanceCounts.map((member) => (
                <tr key={member.id}>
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

                      <span>{member.name}</span>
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
                            aria-label={`${member.name}, ${weekdays[index]}`}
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
              ))}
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
              style={{ verticalAlign: "middle", marginRight: "5px" }}
            />
            Team Leader
          </span>

          <span>
            <input
              type="checkbox"
              checked
              readOnly
              style={{ verticalAlign: "middle", marginRight: "5px" }}
            />
            İştirak edib
          </span>
        </div>
      </div>
    </section>
  );
}

export default AdminTeamDetail;