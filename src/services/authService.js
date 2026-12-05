
import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const adminLogin = async (credentials) => {
  try {
    const response = await api.post(
      endpoints.auth.adminLogin,
      {
        username: credentials.username,
        password: credentials.password,
      }
    );

    // Backend tokeni birbaşa String kimi qaytarır
    const data = response.data;

    let token;

    if (typeof data === "string") {
      token = data.trim().replace(/^"|"$/g, "");
    } else {
      token =
        data?.token ||
        data?.accessToken ||
        data?.jwt;
    }

    if (!token) {
      throw new Error("Backend-dən JWT token gəlmədi.");
    }

    sessionStorage.setItem("ecohub_admin_token", token);

    return {
      success: true,
      token,
    };
  } catch (error) {
    console.error("Admin login xətası:", error);

    throw new Error(
      error.response?.data?.message ||
      error.response?.data ||
      error.message ||
      "Login zamanı xəta baş verdi."
    );
  }
};

export const adminLogout = () => {
  sessionStorage.removeItem("ecohub_admin_token");
};

export const isAdminAuthenticated = () => {
  return Boolean(
    sessionStorage.getItem("ecohub_admin_token")
  );
};

export default {
  adminLogin,
  adminLogout,
  isAdminAuthenticated,
};
