import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

// PUBLIC: Könüllülük müraciəti göndər
export const submitVolunteerApplication = async (applicationData) => {
  const response = await api.post(
    endpoints.volunteers.public,
    applicationData
  );
  return response.data;
};

// ADMIN: Bütün müraciətləri gətir
export const getApplications = async () => {
  const response = await api.get(
    endpoints.volunteers.applications
  );
  return response.data;
};

// ADMIN: Müraciət detalı
export const getApplicationById = async (id) => {
  const response = await api.get(
    endpoints.volunteers.applicationDetail(
      encodeURIComponent(id)
    )
  );
  return response.data;
};

// ADMIN: Müraciətin statusunu dəyiş
export const updateVolunteerStatus = async (id, status) => {
  const response = await api.patch(
    `/admin/volunteers/${encodeURIComponent(id)}/status`,
    null,
    { params: { status } }
  );
  return response.data;
};

// ADMIN: Aktiv və qəbul edilmiş könüllülər
export const getVolunteers = async () => {
  const response = await api.get(
    endpoints.volunteers.active
  );
  return response.data;
};

// ADMIN: Könüllü detalı
export const getVolunteerById = async (id) => {
  const response = await api.get(
    endpoints.volunteers.activeDetail(
      encodeURIComponent(id)
    )
  );
  return response.data;
};

// ADMIN: Könüllü məlumatlarını yenilə
export const updateVolunteer = async (id, volunteerData) => {
  const response = await api.put(
    endpoints.volunteers.activeDetail(
      encodeURIComponent(id)
    ),
    volunteerData
  );
  return response.data;
};

// ADMIN: Könüllünü sil
export const deleteVolunteer = async (id) => {
  const response = await api.delete(
    endpoints.volunteers.activeDetail(
      encodeURIComponent(id)
    )
  );
  return response.data;
};

// ADMIN: Yeni könüllü yarat
export const createVolunteer = async (volunteerData) => {
  const response = await api.post(
    endpoints.volunteers.active,
    volunteerData
  );
  return response.data;
};

// ADMIN: Komandaları gətir
export const getVolunteerTeams = async () => {
  const response = await api.get(
    endpoints.volunteers.teams
  );
  return response.data;
};

// ADMIN: Yeni komanda yarat
export const createVolunteerTeam = async (name) => {
  const response = await api.post(
    endpoints.volunteers.teams,
    { name }
  );
  return response.data;
};

// ADMIN: Könüllünü komandaya təyin et
export const assignVolunteerToTeam = async (id, teamId) => {
  const response = await api.put(
    endpoints.volunteers.assignTeam(
      encodeURIComponent(id)
    ),
    null,
    { params: { teamId } }
  );
  return response.data;
};

// ADMIN: Könüllünün aktivliyini dəyiş
export const updateVolunteerActivity = async (id, active) => {
  const response = await api.patch(
    endpoints.volunteers.activity(
      encodeURIComponent(id)
    ),
    null,
    { params: { active } }
  );
  return response.data;
};

// ADMIN: Team Leader statusunu dəyiş
export const updateVolunteerTeamLeader = async (
  id,
  isTeamLeader
) => {
  const response = await api.patch(
    `/admin/volunteers/${encodeURIComponent(id)}/team-leader`,
    null,
    { params: { isTeamLeader } }
  );
  return response.data;
};

// ADMIN: Könüllü statistikası
export const getVolunteerStats = async () => {
  const response = await api.get(
    endpoints.volunteers.stats
  );
  return response.data;
};

// ADMIN: Sertifikat siyahısı
export const getCertificateVolunteers = async () => {
  const response = await api.get(
    endpoints.volunteers.certificates
  );
  return response.data;
};

// ADMIN: Sertifikat statistikası
export const getCertificateStats = async () => {
  const response = await api.get(
    endpoints.volunteers.certificateStats
  );
  return response.data;
};

// ADMIN: Sertifikat ver
export const issueVolunteerCertificate = async (id) => {
  const response = await api.put(
    endpoints.volunteers.issueCertificate(
      encodeURIComponent(id)
    )
  );
  return response.data;
};

export default {
  submitVolunteerApplication,
  getApplications,
  getApplicationById,
  updateVolunteerStatus,
  getVolunteers,
  getVolunteerById,
  updateVolunteer,
  deleteVolunteer,
  createVolunteer,
  getVolunteerTeams,
  createVolunteerTeam,
  assignVolunteerToTeam,
  updateVolunteerActivity,
  updateVolunteerTeamLeader,
  getVolunteerStats,
  getCertificateVolunteers,
  getCertificateStats,
  issueVolunteerCertificate,
};