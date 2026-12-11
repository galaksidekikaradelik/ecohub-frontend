
import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

// Public contact form
export const sendContactMessage = async (messageData) => {
  const { data } = await api.post(
    endpoints.contact.public,
    messageData
  );

  return data;
};

// Admin - all messages
export const getContactMessages = async () => {
  const { data } = await api.get(endpoints.contact.admin);
  return data;
};

// Admin - message details
export const getContactMessageById = async (id) => {
  const { data } = await api.get(
    endpoints.contact.adminDetail(id)
  );

  return data;
};

// Admin - create message
export const createAdminContactMessage = async (messageData) => {
  const { data } = await api.post(
    endpoints.contact.admin,
    messageData
  );

  return data;
};

// Admin - delete message
export const deleteContactMessage = async (id) => {
  const { data } = await api.delete(
    endpoints.contact.adminDetail(id)
  );

  return data;
};

export default {
  sendContactMessage,
  getContactMessages,
  getContactMessageById,
  createAdminContactMessage,
  deleteContactMessage,
};
