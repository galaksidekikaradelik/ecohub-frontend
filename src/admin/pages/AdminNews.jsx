
import React, { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, X, FolderPlus } from "lucide-react";
import ImageUploader from "../components/ImageUploader";

import {
  getAdminNews,
  getAdminNewsCategories,
  createNews,
  updateNews,
  deleteNews as deleteNewsRequest,
  createNewsCategory,
  updateNewsCategory,
} from "../../services/newsService";

const emptyForm = {
  titleAz: "",
  titleEn: "",
  category: "",
  date: "",
  descriptionAz: "",
  descriptionEn: "",
  descriptionLongAz: "",
  descriptionLongEn: "",
  images: [],
  imageUrl: "",
};

function AdminNews() {
  const [news, setNews] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Kateqoriya modalı
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [categorySaving, setCategorySaving] = useState(false);

  // Xəbərləri və kateqoriyaları yüklə
  const fetchData = async () => {
    try {
      setLoading(true);

      const [newsData, categoryData] = await Promise.all([
        getAdminNews(),
        getAdminNewsCategories(),
      ]);

      setNews(Array.isArray(newsData) ? newsData : []);
      setCategories(Array.isArray(categoryData) ? categoryData : []);
    } catch (error) {
      console.error(
        "Məlumatlar yüklənmədi:",
        error.response?.data || error
      );

      alert("Xəbərləri və kateqoriyaları yükləmək mümkün olmadı.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Form sahələrini yenilə
  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Yeni xəbər
  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setModalOpen(true);
  };

  // Xəbəri redaktə et
  const openEdit = (item) => {
    setEditingId(item.id);

    setForm({
      titleAz: item.titleAz || "",
      titleEn: item.titleEn || "",
      category: item.category?.id
        ? String(item.category.id)
        : "",
      date: item.date || "",
      descriptionAz: item.descriptionAz || "",
      descriptionEn: item.descriptionEn || "",
      descriptionLongAz: item.contentAz || "",
      descriptionLongEn: item.contentEn || "",
      images: item.imageUrl ? [item.imageUrl] : [],
      imageUrl: item.imageUrl || "",
    });

    setModalOpen(true);
  };

  // Xəbəri yadda saxla
  const saveNews = async (event) => {
    event.preventDefault();

    if (!form.titleAz.trim() || !form.titleEn.trim()) {
      alert("Azərbaycan və İngilis dilində xəbər başlığını daxil et.");
      return;
    }

    if (!form.category) {
      alert("Xəbər üçün kateqoriya seç.");
      return;
    }

    try {
      setSaving(true);

      const selectedImage = form.images?.[0];

      const imageFile =
        selectedImage instanceof File ? selectedImage : null;

      const newsData = {
        titleAz: form.titleAz.trim(),
        titleEn: form.titleEn.trim(),

        descriptionAz: form.descriptionAz,
        descriptionEn: form.descriptionEn,

        contentAz: form.descriptionLongAz,
        contentEn: form.descriptionLongEn,

        date: form.date,

        category: {
          id: Number(form.category),
        },

        imageUrl: form.imageUrl || null,
      };

      if (editingId) {
        await updateNews(editingId, newsData, imageFile);
      } else {
        await createNews(newsData, imageFile);
      }

      setModalOpen(false);
      setForm({ ...emptyForm });
      setEditingId(null);

      await fetchData();

      alert(
        editingId
          ? "Xəbər uğurla yeniləndi."
          : "Xəbər uğurla əlavə edildi."
      );
    } catch (error) {
      console.error(
        "Xəbər yadda saxlanmadı:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
          "Xəbəri yadda saxlamaq mümkün olmadı."
      );
    } finally {
      setSaving(false);
    }
  };

  // Xəbəri sil
  const handleDeleteNews = async (id) => {
    if (!window.confirm("Bu xəbəri silmək istədiyinizə əminsiniz?")) {
      return;
    }

    try {
      await deleteNewsRequest(id);

      setNews((prev) => prev.filter((item) => item.id !== id));

      alert("Xəbər uğurla silindi.");
    } catch (error) {
      console.error(
        "Xəbər silinmədi:",
        error.response?.data || error
      );

      alert("Xəbəri silmək mümkün olmadı.");
    }
  };

  // Kateqoriya yaratma modalı
  const openCategoryCreate = () => {
    setEditingCategoryId(null);
    setCategoryName("");
    setCategoryModalOpen(true);
  };

  // Kateqoriyanı redaktə et
  const openCategoryEdit = (category) => {
    setEditingCategoryId(category.id);
    setCategoryName(category.name || "");
    setCategoryModalOpen(true);
  };

  // Kateqoriya yarat və ya yenilə
  const saveCategory = async (event) => {
    event.preventDefault();

    if (!categoryName.trim()) {
      alert("Kateqoriya adını daxil et.");
      return;
    }

    try {
      setCategorySaving(true);

      const categoryData = {
        name: categoryName.trim(),
      };

      if (editingCategoryId) {
        await updateNewsCategory(
          editingCategoryId,
          categoryData
        );
      } else {
        await createNewsCategory(categoryData);
      }

      const updatedCategories = await getAdminNewsCategories();

      setCategories(
        Array.isArray(updatedCategories) ? updatedCategories : []
      );

      setCategoryModalOpen(false);
      setCategoryName("");
      setEditingCategoryId(null);

      alert(
        editingCategoryId
          ? "Kateqoriya yeniləndi."
          : "Kateqoriya yaradıldı."
      );
    } catch (error) {
      console.error(
        "Kateqoriya yadda saxlanmadı:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
          "Kateqoriyanı yadda saxlamaq mümkün olmadı."
      );
    } finally {
      setCategorySaving(false);
    }
  };

  // Axtarış
  const filteredNews = news.filter((item) =>
    (item.titleAz || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Kateqoriya adı
  const getCategoryName = (item) => {
    return item.category?.name || "";
  };

  return (
    <section>
      {/* Səhifə başlığı */}
      <div className="admin-page-heading">
        <div>
          <h1>Xəbərlər</h1>
        </div>

        <div className="admin-table-actions">
          <button
            type="button"
            className="admin-btn admin-btn-secondary"
            onClick={openCategoryCreate}
          >
            <FolderPlus size={18} />
            Kateqoriya yarat
          </button>

          <button
            type="button"
            className="admin-btn"
            onClick={openCreate}
          >
            <Plus size={18} />
            Yeni xəbər
          </button>
        </div>
      </div>

      {/* Xəbərlər cədvəli */}
      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />

            <input
              className="admin-input"
              placeholder="Xəbər axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span className="admin-muted-text">
            {news.length} xəbər
          </span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Şəkil</th>
                <th>Xəbərin adı</th>
                <th>Kateqoriya</th>
                <th>Tarix</th>
                <th>Əməliyyat</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5">Xəbərlər yüklənir...</td>
                </tr>
              ) : (
                filteredNews.map((item) => (
                  <tr key={item.id}>
                    <td>
                      {item.imageUrl && (
                        <img
                          className="admin-table-image"
                          src={item.imageUrl}
                          alt={item.titleAz || "Xəbər şəkli"}
                        />
                      )}
                    </td>

                    <td>{item.titleAz}</td>
                    <td>{getCategoryName(item)}</td>
                    <td>{item.date}</td>

                    <td>
                      <div className="admin-table-actions">
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => openEdit(item)}
                          title="Redaktə"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className="admin-icon-btn danger"
                          onClick={() => handleDeleteNews(item.id)}
                          title="Sil"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {!loading && filteredNews.length === 0 && (
            <div className="admin-empty">
              Xəbər tapılmadı.
            </div>
          )}
        </div>
      </div>

      {/* Xəbər yarat / redaktə modalı */}
      {modalOpen && (
        <div className="admin-modal-backdrop">
          <form
            className="admin-modal"
            onSubmit={saveNews}
          >
            <div className="admin-modal-header">
              <div>
                <h2>
                  {editingId ? "Xəbəri redaktə et" : "Yeni xəbər"}
                </h2>

                <p>
                  Xəbərin bütün məlumatlarını daxil et.
                </p>
              </div>

              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setModalOpen(false)}
                aria-label="Bağla"
              >
                <X size={21} />
              </button>
            </div>

            <div className="admin-form-grid">
              {/* Başlıqlar */}
              <div className="admin-form-group">
                <label>Xəbərin adı (AZ) *</label>

                <input
                  className="admin-input"
                  value={form.titleAz}
                  onChange={(e) =>
                    updateField("titleAz", e.target.value)
                  }
                  placeholder="Xəbərin Azərbaycan dilində adı"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>News title (EN) *</label>

                <input
                  className="admin-input"
                  value={form.titleEn}
                  onChange={(e) =>
                    updateField("titleEn", e.target.value)
                  }
                  placeholder="News title in English"
                  required
                />
              </div>

              {/* Kateqoriya */}
              <div className="admin-form-group">
                <label>Kateqoriya *</label>

                <select
                  className="admin-input"
                  value={form.category}
                  onChange={(e) =>
                    updateField("category", e.target.value)
                  }
                  required
                >
                  <option value="">Kateqoriya seç</option>

                  {categories.map((category) => (
                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>
                  ))}
                </select>

                {categories.length === 0 && (
                  <small>
                    Əvvəlcə yeni kateqoriya yarat.
                  </small>
                )}
              </div>

              <div className="admin-form-group">
                <label>Tarix</label>

                <input
                  type="date"
                  className="admin-input"
                  value={form.date}
                  onChange={(e) =>
                    updateField("date", e.target.value)
                  }
                />
              </div>

              {/* Qısa məzmun */}
              <div className="admin-form-group">
                <label>Qısa məzmun (AZ)</label>

                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={form.descriptionAz}
                  onChange={(e) =>
                    updateField("descriptionAz", e.target.value)
                  }
                  placeholder="Xəbərin qısa məzmunu..."
                />
              </div>

              <div className="admin-form-group">
                <label>Short content (EN)</label>

                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={form.descriptionEn}
                  onChange={(e) =>
                    updateField("descriptionEn", e.target.value)
                  }
                  placeholder="Short news content..."
                />
              </div>

              {/* Ətraflı məzmun */}
              <div className="admin-form-group admin-form-full">
                <label>Ətraflı məzmun (AZ)</label>

                <textarea
                  className="admin-textarea admin-long-textarea"
                  rows={7}
                  value={form.descriptionLongAz}
                  onChange={(e) =>
                    updateField("descriptionLongAz", e.target.value)
                  }
                  placeholder="Xəbərin ətraflı məzmununu yaz..."
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Detailed content (EN)</label>

                <textarea
                  className="admin-textarea admin-long-textarea"
                  rows={7}
                  value={form.descriptionLongEn}
                  onChange={(e) =>
                    updateField("descriptionLongEn", e.target.value)
                  }
                  placeholder="Write the full news content..."
                />
              </div>

              {/* Şəkil */}
              <div className="admin-form-group admin-form-full">
                <label>Xəbər şəkli</label>

                <ImageUploader
                  images={form.images}
                  multiple={false}
                  onChange={(images) => {
                    updateField("images", images);

                    if (images.length === 0) {
                      updateField("imageUrl", "");
                    }
                  }}
                />
              </div>
            </div>

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-btn admin-btn-secondary"
                onClick={() => setModalOpen(false)}
                disabled={saving}
              >
                Ləğv et
              </button>

              <button
                type="submit"
                className="admin-btn"
                disabled={saving || categories.length === 0}
              >
                {saving ? "Yadda saxlanılır..." : "Yadda saxla"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Kateqoriya yarat / redaktə modalı */}
      {categoryModalOpen && (
        <div className="admin-modal-backdrop">
          <form
            className="admin-modal"
            onSubmit={saveCategory}
          >
            <div className="admin-modal-header">
              <div>
                <h2>
                  {editingCategoryId
                    ? "Kateqoriyanı redaktə et"
                    : "Yeni kateqoriya"}
                </h2>

                <p>
                  Xəbərlər üçün kateqoriya adı daxil et.
                </p>
              </div>

              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setCategoryModalOpen(false)}
                aria-label="Bağla"
              >
                <X size={21} />
              </button>
            </div>

            <div className="admin-form-group">
              <label>Kateqoriya adı</label>

              <input
                className="admin-input"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="Məsələn: Ekologiya"
                required
              />
            </div>

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-btn admin-btn-secondary"
                onClick={() => setCategoryModalOpen(false)}
                disabled={categorySaving}
              >
                Ləğv et
              </button>

              <button
                type="submit"
                className="admin-btn"
                disabled={categorySaving}
              >
                {categorySaving
                  ? "Yadda saxlanılır..."
                  : "Yadda saxla"}
              </button>
            </div>

            {/* Mövcud kateqoriyalar */}
            <div className="admin-category-list">
              <h3>Mövcud kateqoriyalar</h3>

              {categories.length === 0 ? (
                <p className="admin-empty">
                  Hələ kateqoriya yaradılmayıb.
                </p>
              ) : (
                categories.map((category) => (
                  <div
                    className="admin-category-item"
                    key={category.id}
                  >
                    <span>{category.name}</span>

                    <button
                      type="button"
                      className="admin-icon-btn"
                      onClick={() => openCategoryEdit(category)}
                      title="Redaktə et"
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default AdminNews;
