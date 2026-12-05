
import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

// Public əlaqə forması
export const sendContactMessage = async (messageData) => {
  const response = await api.post(
    endpoints.contact.public,
    messageData
  );

  return response.data;
};

// Admin bütün mesajlar
export const getContactMessages = async () => {
  const response = await api.get(endpoints.contact.admin);
  return response.data;
};

// Admin mesaj detalı
export const getContactMessageById = async (id) => {
  const response = await api.get(
    endpoints.contact.adminDetail(encodeURIComponent(id))
  );

  return response.data;
};

// Admin mesaj göndərmək
export const createAdminContactMessage = async (messageData) => {
  const response = await api.post(
    endpoints.contact.admin,
    messageData
  );

  return response.data;
};

// Mesaj silmək
export const deleteContactMessage = async (id) => {
  const response = await api.delete(
    endpoints.contact.adminDetail(encodeURIComponent(id))
  );

  return response.data;
};

export default {
  sendContactMessage,
  getContactMessages,
  getContactMessageById,
  createAdminContactMessage,
  deleteContactMessage,
};
