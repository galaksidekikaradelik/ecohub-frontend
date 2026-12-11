
const STORAGE_KEYS = {
  projects: "ecohub_admin_projects",
  news: "ecohub_admin_news",
};

export function getContent(key, initialData) {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS[key]);

    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error("Məlumat oxunarkən xəta:", error);
  }

  return initialData;
}

export function saveContent(key, data) {
  try {
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Məlumat yadda saxlanarkən xəta:", error);
    return false;
  }
}
