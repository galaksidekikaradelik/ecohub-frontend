
import api from "../api/axiosInstance";
import endpoints from "../api/endpoints";

// ======================================
// PUBLIC NEWS
// ======================================

// Bütün xəbərləri və ya kateqoriyaya görə xəbərləri gətir
export const getNews = async (category) => {
  const response = await api.get(endpoints.news.list, {
    params: category ? { category } : {},
  });

  return response.data;
};

// Xəbərin detalları
export const getNewsById = async (id) => {
  const response = await api.get(
    endpoints.news.detail(encodeURIComponent(id))
  );

  return response.data;
};

// Public kateqoriyalar
export const getNewsCategories = async () => {
  const response = await api.get(endpoints.news.categories);

  return response.data;
};


// ======================================
// ADMIN NEWS
// ======================================

// Admin üçün bütün xəbərləri gətir
export const getAdminNews = async () => {
  const response = await api.get(endpoints.news.admin);

  return response.data;
};

// Admin üçün bir xəbərin detalları
export const getAdminNewsById = async (id) => {
  const response = await api.get(
    endpoints.news.adminDetail(encodeURIComponent(id))
  );

  return response.data;
};


// ======================================
// NEWS FORMDATA
// ======================================

// Xəbər məlumatlarını və şəkli multipart formatına hazırla
const createNewsFormData = (newsData, file) => {
  const formData = new FormData();

  // Backend @RequestPart("news") String newsJson gözləyir
  formData.append(
    "news",
    new Blob(
      [JSON.stringify(newsData)],
      { type: "application/json" }
    )
  );

  // Şəkil varsa ayrıca file hissəsinə əlavə et
  if (file instanceof File) {
    formData.append("file", file);
  }

  return formData;
};


// ======================================
// CREATE NEWS
// ======================================

export const createNews = async (newsData, file = null) => {
  const formData = createNewsFormData(newsData, file);

  const response = await api.post(
    endpoints.news.admin,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};


// ======================================
// UPDATE NEWS
// ======================================

export const updateNews = async (id, newsData, file = null) => {
  const formData = createNewsFormData(newsData, file);

  const response = await api.put(
    endpoints.news.adminDetail(encodeURIComponent(id)),
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};


// ======================================
// DELETE NEWS
// ======================================

export const deleteNews = async (id) => {
  const response = await api.delete(
    endpoints.news.adminDetail(encodeURIComponent(id))
  );

  return response.data;
};


// ======================================
// ADMIN NEWS CATEGORIES
// ======================================

// Bütün admin kateqoriyalarını gətir
export const getAdminNewsCategories = async () => {
  const response = await api.get(endpoints.news.adminCategories);

  return response.data;
};

// Yeni kateqoriya yarat
export const createNewsCategory = async (categoryData) => {
  const response = await api.post(
    endpoints.news.adminCategories,
    categoryData
  );

  return response.data;
};

// Kateqoriyanı yenilə
export const updateNewsCategory = async (id, categoryData) => {
  const response = await api.put(
    endpoints.news.adminCategoryDetail(encodeURIComponent(id)),
    categoryData
  );

  return response.data;
};

// Kateqoriyanı sil
export const deleteNewsCategory = async (id) => {
  const response = await api.delete(
    endpoints.news.adminCategoryDetail(encodeURIComponent(id))
  );

  return response.data;
};
