
import api from "../api/axiosInstance";

const getData = (response) => response.data?.data ?? response.data;

// Public layihələr
export const getProjects = async () => {
  const response = await api.get("/projects/all");
  return getData(response);
};

// Public layihə detalları
export const getProjectById = async (id) => {
  const response = await api.get(`/projects/${id}`);
  return getData(response);
};

// Admin layihələr
export const getAdminProjects = async () => {
  const response = await api.get("/admin/projects");
  return getData(response);
};

// Admin layihə detalları
export const getAdminProjectById = async (id) => {
  const response = await api.get(`/admin/projects/${id}`);
  return getData(response);
};

// Admin kateqoriyalar
export const getProjectCategories = async () => {
  const response = await api.get("/admin/categories");
  return getData(response);
};

// Public kateqoriyalar
// Backend-də GET /api/categories endpoint-i olmalıdır.
export const getPublicProjectCategories = async () => {
  const response = await api.get("/categories");
  return getData(response);
};

// Yeni kateqoriya yarat
export const createProjectCategory = async (category) => {
  const response = await api.post("/admin/categories", category);
  return getData(response);
};

// Multipart form-data
const createProjectFormData = (project, file) => {
  const formData = new FormData();

  formData.append("project", JSON.stringify(project));

  if (file instanceof File) {
    formData.append("file", file);
  }

  return formData;
};

// Yeni layihə
export const createProject = async (project, file) => {
  const formData = createProjectFormData(project, file);

  const response = await api.post("/admin/projects", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return getData(response);
};

// Layihəni redaktə et
export const updateProject = async (id, project, file) => {
  const formData = createProjectFormData(project, file);

  const response = await api.put(`/admin/projects/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return getData(response);
};

// Layihəni sil
export const deleteProject = async (id) => {
  const response = await api.delete(`/admin/projects/${id}`);
  return getData(response);
};

export default {
  getProjects,
  getProjectById,
  getAdminProjects,
  getAdminProjectById,
  getProjectCategories,
  getPublicProjectCategories,
  createProjectCategory,
  createProject,
  updateProject,
  deleteProject,
};
