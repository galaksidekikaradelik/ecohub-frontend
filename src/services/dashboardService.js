
import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

// Dashboard statistikaları
export const getDashboardStats = async () => {
  const response = await api.get(
    endpoints.dashboard.stats
  );

  return response.data;
};

// Ən son müraciətlər
export const getLatestApplications = async () => {
  const response = await api.get(
    endpoints.dashboard.latestApplications
  );

  return response.data;
};

export default {
  getDashboardStats,
  getLatestApplications,
};
