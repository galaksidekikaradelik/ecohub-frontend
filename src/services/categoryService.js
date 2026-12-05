
import api from "../api/axiosInstance";

const BASE_URL = "/admin/categories";

export const getCategories = async () => {
  const response = await api.get(BASE_URL);
  return response.data;
};

export const getCategoryById = async (id) => {
  const response = await api.get(`${BASE_URL}/${id}`);
  return response.data;
};

export const updateCategory = async (id, categoryData) => {
  const response = await api.put(
    `${BASE_URL}/${id}`,
    categoryData
  );

  return response.data;
};

export const deleteCategory = async (id) => {
  const response = await api.delete(`${BASE_URL}/${id}`);
  return response.data;
};

export default {
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
