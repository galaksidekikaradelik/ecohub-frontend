import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const getPartners = async () => {
  const response = await api.get(endpoints.partners.list);
  return response.data;
};

export const getAdminPartners = async () => {
  const response = await api.get(endpoints.partners.admin);
  return response.data;
};

const createPartnerFormData = (partnerData, file) => {
  const formData = new FormData();

  formData.append(
    "partner",
    new Blob([JSON.stringify(partnerData)], {
      type: "application/json",
    })
  );

  if (file instanceof File) {
    formData.append("file", file);
  }

  return formData;
};

export const createPartner = async (partnerData, file = null) => {
  const formData = createPartnerFormData(partnerData, file);

  const response = await api.post(endpoints.partners.admin, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const updatePartner = async (id, partnerData, file = null) => {
  const formData = createPartnerFormData(partnerData, file);

  const response = await api.put(
    endpoints.partners.adminDetail(id),
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const deletePartner = async (id) => {
  const response = await api.delete(endpoints.partners.adminDetail(id));
  return response.data;
};