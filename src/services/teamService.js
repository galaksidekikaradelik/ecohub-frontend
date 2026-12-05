
import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

// Bütün komandalar
export const getTeams = async () => {
  const response = await api.get(endpoints.teams.list);
  return response.data;
};

// Komanda detalları və üzvləri
export const getTeamById = async (id) => {
  const response = await api.get(
    endpoints.teams.detail(encodeURIComponent(id))
  );

  return response.data;
};

// Yeni komanda yarat
export const createTeam = async (teamData) => {
  const response = await api.post(
    endpoints.teams.create,
    teamData
  );

  return response.data;
};

// Komandanı yenilə
export const updateTeam = async (id, teamData) => {
  const response = await api.put(
    endpoints.teams.update(encodeURIComponent(id)),
    teamData
  );

  return response.data;
};

// Komandanı sil
export const deleteTeam = async (id) => {
  const response = await api.delete(
    endpoints.teams.delete(encodeURIComponent(id))
  );

  return response.data;
};

export default {
  getTeams,
  getTeamById,
  createTeam,
  updateTeam,
  deleteTeam,
};
