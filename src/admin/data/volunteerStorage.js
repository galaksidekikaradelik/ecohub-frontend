const APPLICATIONS_KEY = "ecohub-applications";
const VOLUNTEERS_KEY = "ecohub-volunteers";
const ATTENDANCE_KEY = "ecohub-attendance";
const CERTIFICATES_KEY = "ecohub-certificates";
const TEAMS_KEY = "ecohub-teams";
const WEEKLY_ARCHIVE_KEY = "ecohub-weekly-archive";

// --------------------------------------------------
// ÜMUMİ STORAGE FUNKSİYALARI
// --------------------------------------------------

const readStorage = (key, fallback = []) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`${key} oxunarkən xəta:`, error);
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`${key} yadda saxlanarkən xəta:`, error);
    return false;
  }
};

const createId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const getLocalDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// --------------------------------------------------
// İLKİN MƏLUMATLAR
// --------------------------------------------------

const INITIAL_TEAMS = [
  { id: "Team 1", name: "Team 1" },
  { id: "Team 2", name: "Team 2" },
  { id: "Team 3", name: "Team 3" },
  { id: "Team 4", name: "Team 4" },
  { id: "Team 5", name: "Team 5" },
  { id: "Team 6", name: "Team 6" },
];

export const TEAM_NAMES = INITIAL_TEAMS.map((team) => team.name);

const INITIAL_APPLICATIONS = [
  {
    id: "application-1",
    name: "Aysel",
    email: "aysel@example.com",
    phone: "",
    status: "pending",
    appliedAt: getLocalDateString(),
  },
  {
    id: "application-2",
    name: "Murad",
    email: "murad@example.com",
    phone: "",
    status: "pending",
    appliedAt: getLocalDateString(),
  },
  {
    id: "application-3",
    name: "Nigar",
    email: "nigar@example.com",
    phone: "",
    status: "accepted",
    appliedAt: getLocalDateString(),
  },
];

const INITIAL_VOLUNTEERS = [
  {
    id: "volunteer-1",
    name: "Nigar",
    email: "nigar@example.com",
    phone: "",
    team: "Team 5",
    status: "active",
    isTeamLeader: false,
    acceptedAt: getLocalDateString(),
  },
];

const initializeStorage = () => {
  if (!localStorage.getItem(TEAMS_KEY)) {
    writeStorage(TEAMS_KEY, INITIAL_TEAMS);
  }

  if (!localStorage.getItem(APPLICATIONS_KEY)) {
    writeStorage(APPLICATIONS_KEY, INITIAL_APPLICATIONS);
  }

  if (!localStorage.getItem(VOLUNTEERS_KEY)) {
    writeStorage(VOLUNTEERS_KEY, INITIAL_VOLUNTEERS);
  }

  if (!localStorage.getItem(ATTENDANCE_KEY)) {
    writeStorage(ATTENDANCE_KEY, {});
  }

  if (!localStorage.getItem(CERTIFICATES_KEY)) {
    writeStorage(CERTIFICATES_KEY, []);
  }

  if (!localStorage.getItem(WEEKLY_ARCHIVE_KEY)) {
    writeStorage(WEEKLY_ARCHIVE_KEY, {});
  }
};

if (typeof window !== "undefined") {
  initializeStorage();
}

// --------------------------------------------------
// APPLICATIONS
// --------------------------------------------------

export const getApplications = () =>
  readStorage(APPLICATIONS_KEY, []);

export const saveApplications = (applications) =>
  writeStorage(APPLICATIONS_KEY, applications);

export const acceptApplication = (applicationId, team = "Team 1") => {
  const applications = getApplications();
  const volunteers = getVolunteers();

  const application = applications.find(
    (item) => String(item.id) === String(applicationId)
  );

  if (!application) return false;

  const alreadyAdded = volunteers.some(
    (volunteer) =>
      volunteer.email &&
      application.email &&
      volunteer.email.toLowerCase() === application.email.toLowerCase()
  );

  if (!alreadyAdded) {
    volunteers.push({
      id: createId(),
      name: application.name,
      email: application.email || "",
      phone: application.phone || "",
      team,
      status: "active",
      isTeamLeader: false,
      acceptedAt: getLocalDateString(),
    });

    saveVolunteers(volunteers);
  }

  const updatedApplications = applications.map((item) =>
    String(item.id) === String(applicationId)
      ? { ...item, status: "accepted" }
      : item
  );

  saveApplications(updatedApplications);

  return true;
};

// --------------------------------------------------
// VOLUNTEERS
// --------------------------------------------------

export const getVolunteers = () =>
  readStorage(VOLUNTEERS_KEY, []);

export const saveVolunteers = (volunteers) =>
  writeStorage(VOLUNTEERS_KEY, volunteers);

export const updateVolunteer = (volunteerId, updates) => {
  const volunteers = getVolunteers();

  const updated = volunteers.map((volunteer) =>
    String(volunteer.id) === String(volunteerId)
      ? { ...volunteer, ...updates }
      : volunteer
  );

  saveVolunteers(updated);
  return updated;
};

export const updateVolunteerTeam = (volunteerId, teamName) => {
  return updateVolunteer(volunteerId, { team: teamName });
};

export const updateVolunteerLeader = (volunteerId, isTeamLeader) => {
  return updateVolunteer(volunteerId, {
    isTeamLeader: Boolean(isTeamLeader),
  });
};

export const completeVolunteer = (volunteerId) => {
  const volunteers = getVolunteers();

  const updated = volunteers.map((volunteer) =>
    String(volunteer.id) === String(volunteerId)
      ? {
          ...volunteer,
          status: "completed",
          completedAt: getLocalDateString(),
        }
      : volunteer
  );

  saveVolunteers(updated);

  const completedVolunteer = updated.find(
    (volunteer) => String(volunteer.id) === String(volunteerId)
  );

  if (completedVolunteer) {
    const certificates = getCertificates();

    const alreadyExists = certificates.some(
      (certificate) =>
        String(certificate.volunteerId) === String(volunteerId)
    );

    if (!alreadyExists) {
      certificates.push({
        id: createId(),
        volunteerId: completedVolunteer.id,
        name: completedVolunteer.name,
        email: completedVolunteer.email || "",
        team: completedVolunteer.team || "",
        completedAt: completedVolunteer.completedAt,
        status: "pending",
      });

      saveCertificates(certificates);
    }
  }

  return updated;
};


// --------------------------------------------------
// TEAMS
// --------------------------------------------------

// Köhnə və səhv formatda saxlanmış komandaları düzəldir
export const getTeams = () => {
  const savedTeams = readStorage(TEAMS_KEY, []);
  const usedIds = new Set();
  let needsSave = false;

  const normalizedTeams = savedTeams.map((team) => {
    let name = "";
    let id = "";

    if (typeof team === "string") {
      // Köhnə format: "Team 1"
      name = team.trim();
      needsSave = true;
    } else if (team && typeof team === "object") {
      id = team.id || "";

      // Əvvəlki səhv zamanı string obyektə spread olunub.
      // Rəqəmli açarlarda köhnə komanda adı hələ də qalır.
      const characterKeys = Object.keys(team)
        .filter((key) => /^\d+$/.test(key))
        .sort((a, b) => Number(a) - Number(b));

      if (!id && characterKeys.length > 0) {
        name = characterKeys
          .map((key) => team[key])
          .join("")
          .trim();

        needsSave = true;
      } else {
        name = String(team.name || "").trim();
      }
    }

    if (!name) {
      needsSave = true;
      return null;
    }

    // ID olmayan və ya təkrarlanan ID-ləri yenilə
    if (!id || usedIds.has(String(id))) {
      id = createId();
      needsSave = true;
    }

    usedIds.add(String(id));

    return { id: String(id), name };
  }).filter(Boolean);

  if (needsSave) {
    writeStorage(TEAMS_KEY, normalizedTeams);
  }

  return normalizedTeams;
};

export const saveTeams = (teams) =>
  writeStorage(TEAMS_KEY, teams);

export const createTeam = (teamName) => {
  const name = String(teamName || "").trim();

  if (!name) {
    return {
      success: false,
      message: "Komanda adı boş ola bilməz.",
    };
  }

  const teams = getTeams();

  const exists = teams.some(
    (team) => team.name.toLowerCase() === name.toLowerCase()
  );

  if (exists) {
    return {
      success: false,
      message: "Bu adda komanda artıq mövcuddur.",
    };
  }

  const newTeam = {
    id: createId(),
    name,
  };

  const saved = saveTeams([...teams, newTeam]);

  if (!saved) {
    return {
      success: false,
      message: "Komanda yadda saxlanılmadı.",
    };
  }

  return { success: true, team: newTeam };
};

export const updateTeam = (teamId, newName) => {
  const name = String(newName || "").trim();

  if (!name) {
    return {
      success: false,
      message: "Komanda adı boş ola bilməz.",
    };
  }

  const teams = getTeams();

  // Yalnız unikal ID ilə seçilmiş komandanı tap
  const teamIndex = teams.findIndex(
    (team) => String(team.id) === String(teamId)
  );

  if (teamIndex === -1) {
    return {
      success: false,
      message: "Komanda tapılmadı. Səhifəni yenilə və yenidən yoxla.",
    };
  }

  const selectedTeam = teams[teamIndex];
  const oldName = selectedTeam.name;

  const duplicate = teams.some(
    (team, index) =>
      index !== teamIndex &&
      team.name.toLowerCase() === name.toLowerCase()
  );

  if (duplicate) {
    return {
      success: false,
      message: "Bu adda komanda artıq mövcuddur.",
    };
  }

  if (oldName === name) {
    return { success: true };
  }

  // Yalnız seçilmiş indeksdəki komandanı dəyiş
  const updatedTeams = teams.map((team, index) =>
    index === teamIndex
      ? { ...team, name }
      : team
  );

  const saved = saveTeams(updatedTeams);

  if (!saved) {
    return {
      success: false,
      message: "Komanda yadda saxlanılmadı.",
    };
  }

  // Könüllülərin komanda adını yenilə
  const volunteers = getVolunteers();

  saveVolunteers(
    volunteers.map((volunteer) =>
      volunteer.team === oldName
        ? { ...volunteer, team: name }
        : volunteer
    )
  );

  // Müraciətlərdəki komanda adını yenilə
  const applications = getApplications();

  saveApplications(
    applications.map((application) =>
      application.team === oldName
        ? { ...application, team: name }
        : application
    )
  );

  // Köhnə həftəlik arxiv açarlarını dəyişmirik.
  // Beləliklə, keçmiş tarixçə qorunur.

  return { success: true };
};

export const deleteTeam = (teamId) => {
  const teams = getTeams();

  const team = teams.find(
    (item) => String(item.id) === String(teamId)
  );

  if (!team) {
    return {
      success: false,
      message: "Komanda tapılmadı.",
    };
  }

  const activeVolunteers = getVolunteers().filter(
    (volunteer) =>
      volunteer.team === team.name &&
      volunteer.status !== "completed"
  );

  if (activeVolunteers.length > 0) {
    return {
      success: false,
      message:
        "Bu komandada aktiv könüllülər var. Əvvəlcə onları başqa komandaya keçirin.",
    };
  }

  const updatedTeams = teams.filter(
    (item) => String(item.id) !== String(teamId)
  );

  const saved = saveTeams(updatedTeams);

  if (!saved) {
    return {
      success: false,
      message: "Komanda silinə bilmədi.",
    };
  }

  return { success: true };
};


// --------------------------------------------------
// ATTENDANCE
// --------------------------------------------------

export const getAttendance = () =>
  readStorage(ATTENDANCE_KEY, {});

export const saveAttendance = (attendance) =>
  writeStorage(ATTENDANCE_KEY, attendance);

export const dateKey = (date) => {
  if (typeof date === "string") return date;
  return getLocalDateString(date);
};

export const getWeekDates = (date = new Date()) => {
  const current = new Date(date);
  current.setHours(0, 0, 0, 0);

  const day = current.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;

  const monday = new Date(current);
  monday.setDate(current.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, index) => {
    const dayDate = new Date(monday);
    dayDate.setDate(monday.getDate() + index);

    return dayDate;
  });
};

const isAttendanceMarked = (record) => {
  if (record === true) return true;
  if (!record) return false;

  if (typeof record === "object") {
    return Boolean(
      record.present ||
      (Array.isArray(record.sessions) && record.sessions.length > 0)
    );
  }

  return false;
};

export const setManualAttendance = (
  volunteerId,
  date,
  present
) => {
  const attendance = getAttendance();
  const key = dateKey(date);

  if (!attendance[key]) {
    attendance[key] = {};
  }

  const previous = attendance[key][volunteerId];

  const sessions =
    previous && typeof previous === "object" && Array.isArray(previous.sessions)
      ? previous.sessions
      : [];

  attendance[key][volunteerId] = {
    present: Boolean(present),
    sessions,
  };

  saveAttendance(attendance);

  const volunteer = getVolunteers().find(
    (item) => String(item.id) === String(volunteerId)
  );

  if (volunteer?.team) {
    saveWeekSnapshot(volunteer.team, date);
  }

  return attendance;
};

// --------------------------------------------------
// QR GİRİŞ-ÇIXIŞ SESSİYALARI
// --------------------------------------------------

export const getVolunteerSessions = (volunteerId, date) => {
  const attendance = getAttendance();
  const key = dateKey(date);
  const record = attendance[key]?.[volunteerId];

  if (!record || typeof record !== "object") {
    return [];
  }

  return Array.isArray(record.sessions) ? record.sessions : [];
};

export const recordQrAttendance = (fullName) => {
  const enteredName = String(fullName || "").trim();

  if (!enteredName) {
    return {
      success: false,
      message: "Zəhmət olmasa ad və soyadınızı daxil edin.",
    };
  }

  const volunteers = getVolunteers();

  const matchingVolunteers = volunteers.filter(
    (volunteer) =>
      volunteer.status !== "completed" &&
      volunteer.name?.trim().toLowerCase() === enteredName.toLowerCase()
  );

  if (matchingVolunteers.length === 0) {
    return {
      success: false,
      message: "Bu adla aktiv könüllü tapılmadı.",
    };
  }

  if (matchingVolunteers.length > 1) {
    return {
      success: false,
      message:
        "Bu adda bir neçə könüllü var. Administratorla əlaqə saxlayın.",
    };
  }

  const volunteer = matchingVolunteers[0];
  const now = new Date();
  const today = getLocalDateString(now);
  const timestamp = now.toISOString();

  const attendance = getAttendance();

  if (!attendance[today]) {
    attendance[today] = {};
  }

  const oldRecord = attendance[today][volunteer.id];

  let sessions = [];

  if (oldRecord === true) {
    sessions = [];
  } else if (oldRecord && typeof oldRecord === "object") {
    sessions = Array.isArray(oldRecord.sessions)
      ? [...oldRecord.sessions]
      : [];
  }

  const openSessionIndex = sessions.findIndex(
    (session) => !session.checkOut
  );

  let action;
  let session;

  if (openSessionIndex !== -1) {
    sessions[openSessionIndex] = {
      ...sessions[openSessionIndex],
      checkOut: timestamp,
      checkOutDisplay: now.toLocaleTimeString("az-AZ", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    session = sessions[openSessionIndex];
    action = "checkout";
  } else {
    session = {
      id: createId(),
      checkIn: timestamp,
      checkOut: null,
      checkInDisplay: now.toLocaleTimeString("az-AZ", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      checkOutDisplay: null,
    };

    sessions.push(session);
    action = "checkin";
  }

  attendance[today][volunteer.id] = {
    present: true,
    sessions,
  };

  saveAttendance(attendance);

  if (volunteer.team) {
    saveWeekSnapshot(volunteer.team, today);
  }

  return {
    success: true,
    action,
    volunteer,
    session,
    message:
      action === "checkin"
        ? `Giriş qeydə alındı. Xoş gəlmisiniz, ${volunteer.name}!`
        : `Çıxış qeydə alındı. Sağ olun, ${volunteer.name}!`,
  };
};

// --------------------------------------------------
// HƏFTƏLİK DAVAMİYYƏT ARXİVİ
// --------------------------------------------------

const toLocalDate = (value) => {
  if (value instanceof Date) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }

  if (typeof value === "string") {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  const parsed = new Date(value);
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
};

const getWeekStartKey = (date) => {
  const weekDates = getWeekDates(toLocalDate(date));
  return dateKey(weekDates[0]);
};

export const saveWeekSnapshot = (teamName, date = new Date()) => {
  if (!teamName) return false;

  const weekDates = getWeekDates(toLocalDate(date));
  const weekStart = dateKey(weekDates[0]);
  const weekEnd = dateKey(weekDates[6]);

  const volunteers = getVolunteers();
  const attendance = getAttendance();

  const teamMembers = volunteers.filter(
    (volunteer) => volunteer.team === teamName
  );

  const members = teamMembers.map((volunteer) => {
    const attendedDates = weekDates.filter((day) => {
      const record = attendance[dateKey(day)]?.[volunteer.id];
      return isAttendanceMarked(record);
    });

    return {
      id: volunteer.id,
      name: volunteer.name,
      team: volunteer.team,
      isTeamLeader: Boolean(volunteer.isTeamLeader),
      attendanceCount: attendedDates.length,
      attendedDates: attendedDates.map(dateKey),
      status: volunteer.status || "active",
    };
  });

  const eligibleMembers = members.filter(
    (member) => !member.isTeamLeader && member.status !== "completed"
  );

  const highestAttendance = eligibleMembers.reduce(
    (highest, member) => Math.max(highest, member.attendanceCount),
    0
  );

  const winners =
    highestAttendance > 0
      ? eligibleMembers.filter(
          (member) => member.attendanceCount === highestAttendance
        )
      : [];

  const archive = readStorage(WEEKLY_ARCHIVE_KEY, {});
  const teamArchive = archive[teamName] || {};

  teamArchive[weekStart] = {
    teamName,
    weekStart,
    weekEnd,
    members,
    winners: winners.map((winner) => ({
      id: winner.id,
      name: winner.name,
      attendanceCount: winner.attendanceCount,
    })),
    updatedAt: new Date().toISOString(),
  };

  archive[teamName] = teamArchive;

  return writeStorage(WEEKLY_ARCHIVE_KEY, archive);
};

export const getTeamWeeklyArchive = (teamName) => {
  if (!teamName) return [];

  const attendance = getAttendance();
  const volunteers = getVolunteers();
  const currentWeekStart = getWeekStartKey(new Date());

  const archive = readStorage(WEEKLY_ARCHIVE_KEY, {});
  const teamArchive = archive[teamName] || {};
  const weeksWithAttendance = new Set();

  Object.entries(attendance).forEach(([date, dayRecords]) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;

    const weekStart = getWeekStartKey(date);

    if (weekStart >= currentWeekStart) return;

    const hasTeamAttendance = volunteers.some((volunteer) => {
      if (volunteer.team !== teamName) return false;
      return isAttendanceMarked(dayRecords?.[volunteer.id]);
    });

    if (hasTeamAttendance) {
      weeksWithAttendance.add(weekStart);
    }
  });

  weeksWithAttendance.forEach((weekStart) => {
    if (!teamArchive[weekStart]) {
      saveWeekSnapshot(teamName, weekStart);
    }
  });

  const updatedArchive = readStorage(WEEKLY_ARCHIVE_KEY, {});
  const updatedTeamArchive = updatedArchive[teamName] || {};

  return Object.values(updatedTeamArchive).sort(
    (a, b) => b.weekStart.localeCompare(a.weekStart)
  );
};

// --------------------------------------------------
// CERTIFICATES
// --------------------------------------------------

export const getCertificates = () =>
  readStorage(CERTIFICATES_KEY, []);

export const saveCertificates = (certificates) =>
  writeStorage(CERTIFICATES_KEY, certificates);

export const updateCertificate = (certificateId, updates) => {
  const certificates = getCertificates();

  const updated = certificates.map((certificate) =>
    String(certificate.id) === String(certificateId)
      ? { ...certificate, ...updates }
      : certificate
  );

  saveCertificates(updated);
  return updated;
};