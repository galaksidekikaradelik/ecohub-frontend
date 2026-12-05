
export const normalizeList = (data) => {
  if (Array.isArray(data)) return data;

  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.volunteers)) return data.volunteers;
  if (Array.isArray(data?.teams)) return data.teams;

  if (data?.data && typeof data.data === "object") {
    return normalizeList(data.data);
  }

  return [];
};

export const normalizeTeams = (items = []) =>
  items.map((team, index) =>
    typeof team === "string"
      ? { id: team, name: team }
      : {
          ...team,
          id: team.id ?? team.teamId ?? index,
          name: team.name ?? team.teamName ?? "",
        }
  );

export const getVolunteerTeamId = (item) => {
  if (item.team && typeof item.team === "object") {
    return item.team.id ?? item.team.teamId ?? "";
  }

  return item.teamId ?? "";
};

export const getVolunteerTeamName = (item) => {
  if (item.team && typeof item.team === "object") {
    return item.team.name ?? item.team.teamName ?? "";
  }

  return (
    item.teamName ||
    (typeof item.team === "string" ? item.team : "")
  );
};

export const getVolunteerName = (item) =>
  item.name ||
  item.fullName ||
  `${item.firstName || ""} ${item.lastName || ""}`.trim() ||
  "Adsız könüllü";

export const getAcceptedDate = (item) =>
  item.admissionDate ||
  item.acceptedDate ||
  item.acceptedAt ||
  item.createdAt ||
  "—";

export const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const initialVolunteerForm = {
  firstName: "",
  lastName: "",
  fatherName: "",
  gender: "",
  birthDate: "",
  email: "",
  phone: "",
  address: "",
  citizenship: "",
  citizenshipOther: "",
  education: "",
  educationOther: "",
  institution: "",
  specialty: "",
  languages: "",
  computerSkills: "",
  canva: "",
  interests: "",
  interestOther: "",
  experience: "",
  expectations: "",
  instagram: "",
  facebook: "",
  linkedin: "",
  extraNotes: "",
  teamId: "",
};
