
import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

// Sertifikat siyahısı
export const getCertificates = async () => {
  const response = await api.get(
    endpoints.volunteers.certificates
  );

  return response.data;
};

// Sertifikat statistikası
export const getCertificateStats = async () => {
  const response = await api.get(
    endpoints.volunteers.certificateStats
  );

  return response.data;
};

export default {
  getCertificates,
  getCertificateStats,
};
