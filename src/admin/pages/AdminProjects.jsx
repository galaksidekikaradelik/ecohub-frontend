import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  RefreshCw,
} from "lucide-react";

import ImageUploader from "../components/ImageUploader";

import {
  getAdminProjects,
  getAdminProjectById,
  getProjectCategories,
  createProjectCategory,
  createProject,
  updateProject,
  deleteProject as removeProject,
} from "../../services/projectService";

// Boş layihə formu
const emptyForm = {
  title: "",
  titleEn: "",
  subtitle: "",
  subtitleEn: "",
  categoryId: "",
  description: "",
  descriptionEn: "",
  mission: "",
  missionEn: "",
  activities: "",
  activitiesEn: "",
  images: [],
};

// Siyahıları normallaşdır
const normalizeList = (data) => {
  if (Array.isArray(data)) return data;
  return data?.content || data?.data || data?.projects || [];
};

const getProjectId = (project) => project.id ?? project.number;

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.response?.data?.error ||
  error.message ||
  "Əməliyyat zamanı xəta baş verdi.";

function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  // Kateqoriya formu
  const [categoryName, setCategoryName] = useState("");
  const [categoryNameEn, setCategoryNameEn] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categorySaving, setCategorySaving] = useState(false);

  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");

  // Məlumatları yüklə
  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [projectData, categoryData] = await Promise.all([
        getAdminProjects(),
        getProjectCategories(),
      ]);

      setProjects(normalizeList(projectData));
      setCategories(normalizeList(categoryData));
    } catch (err) {
      console.error("Layihələr yüklənmədi:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Layihə axtarışı
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const title = project.titleAz || project.title || "";
      const titleEn = project.titleEn || "";

      return `${title} ${titleEn}`
        .toLowerCase()
        .includes(search.toLowerCase());
    });
  }, [projects, search]);

  // Form sahələrini yenilə
  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Layihə modalını bağla
  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm({ ...emptyForm });
  };

  // Kateqoriya modalını bağla
  const closeCategoryModal = () => {
    if (categorySaving) return;

    setCategoryModalOpen(false);
    setCategoryName("");
    setCategoryNameEn("");
    setCategoryError("");
  };

  // Yeni layihə modalı
  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
    setModalOpen(true);
  };

  // Layihəni redaktə et
  const openEdit = async (project) => {
    const id = getProjectId(project);

    setError("");
    setEditingId(id);
    setModalOpen(true);

    try {
      const details = await getAdminProjectById(id);

      const categoryName =
        details.categoryAz ||
        details.category?.name ||
        details.category ||
        "";

      const matchedCategory = categories.find(
        (item) =>
          String(item.id) === String(details.category?.id) ||
          item.name === categoryName
      );

      const activitiesAz =
        details.activitiesAz || details.activities || [];

      setForm({
        title: details.titleAz || details.title || "",
        titleEn: details.titleEn || "",

        subtitle: details.subtitleAz || details.subtitle || "",
        subtitleEn: details.subtitleEn || "",

        categoryId: matchedCategory
          ? String(matchedCategory.id)
          : details.category?.id
            ? String(details.category.id)
            : "",

        description: details.descriptionAz || details.description || "",
        descriptionEn: details.descriptionEn || "",

        mission: details.missionAz || details.mission || "",
        missionEn: details.missionEn || "",

        activities: Array.isArray(activitiesAz)
          ? activitiesAz.join("\n")
          : "",

        activitiesEn: Array.isArray(details.activitiesEn)
          ? details.activitiesEn.join("\n")
          : "",

        images: (details.imageUrl || details.image)
          ? [details.imageUrl || details.image]
          : [],
      });
    } catch (err) {
      console.error("Layihə detalları yüklənmədi:", err);
      setError(getErrorMessage(err));
      setEditingId(null);
      setModalOpen(false);
    }
  };

  // Yeni kateqoriya yarat
  const saveCategory = async (event) => {
    event.preventDefault();

    setCategoryError("");

    if (!categoryName.trim() || !categoryNameEn.trim()) {
      setCategoryError(
        "Hər iki dildə kateqoriya adını daxil edin."
      );
      return;
    }

    // Təkrar kateqoriya yoxlaması
    const alreadyExists = categories.some(
      (category) =>
        category.name?.trim().toLowerCase() ===
          categoryName.trim().toLowerCase() ||
        category.nameEn?.trim().toLowerCase() ===
          categoryNameEn.trim().toLowerCase()
    );

    if (alreadyExists) {
      setCategoryError("Bu kateqoriya artıq mövcuddur.");
      return;
    }

    setCategorySaving(true);

    try {
      // ID göndərilmir, ID-ni database özü yaradır
      const newCategory = await createProjectCategory({
        name: categoryName.trim(),
        nameEn: categoryNameEn.trim(),
      });

      // Backend-dən kateqoriyaları yenidən götür
      const categoryData = await getProjectCategories();
      const updatedCategories = normalizeList(categoryData);

      setCategories(updatedCategories);

      // Yeni yaradılan kateqoriyanı tap
      const createdCategory = updatedCategories.find(
        (item) =>
          String(item.id) === String(newCategory?.id) ||
          item.name?.trim().toLowerCase() ===
            categoryName.trim().toLowerCase()
      );

      if (createdCategory) {
        updateField("categoryId", String(createdCategory.id));
      }

      setCategoryName("");
      setCategoryNameEn("");
      setCategoryModalOpen(false);
      setCategoryError("");
    } catch (err) {
      console.error("Kateqoriya yaradılmadı:", err);
      setCategoryError(getErrorMessage(err));
    } finally {
      setCategorySaving(false);
    }
  };

  // Layihəni yadda saxla
  const saveProject = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Layihənin adını daxil edin.");
      return;
    }

    const selectedCategory = categories.find(
      (item) => String(item.id) === String(form.categoryId)
    );

    if (!selectedCategory) {
      setError("Layihə kateqoriyasını seçin.");
      return;
    }

    const selectedFile = form.images.find(
      (image) => image instanceof File
    );

    const existingImage = form.images.find(
      (image) => typeof image === "string"
    );

    const projectData = {
      title: form.title.trim(),
      titleEn: form.titleEn.trim(),

      subtitle: form.subtitle.trim(),
      subtitleEn: form.subtitleEn.trim(),

      description: form.description.trim(),
      descriptionEn: form.descriptionEn.trim(),

      mission: form.mission.trim(),
      missionEn: form.missionEn.trim(),

      category: {
        id: selectedCategory.id,
        name: selectedCategory.name,
        nameEn: selectedCategory.nameEn || "",
      },

      activities: form.activities
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),

      activitiesEn: form.activitiesEn
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),

      ...(existingImage ? { imageUrl: existingImage } : {}),
    };

    setSaving(true);

    try {
      if (editingId !== null) {
        await updateProject(editingId, projectData, selectedFile);
      } else {
        await createProject(projectData, selectedFile);
      }

      closeModal();
      await loadData();
    } catch (err) {
      console.error("Layihə yadda saxlanmadı:", err);
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // Layihəni sil
  const handleDelete = async (project) => {
    const id = getProjectId(project);

    if (!window.confirm("Bu layihəni silmək istədiyinizə əminsiniz?")) {
      return;
    }

    setError("");

    try {
      await removeProject(id);
      await loadData();
    } catch (err) {
      console.error("Layihə silinmədi:", err);
      setError(getErrorMessage(err));
    }
  };

  return (
    <section>
      {/* SƏHİFƏ BAŞLIĞI */}
      <div className="admin-page-heading">
        <div>
          <h1>Layihələr</h1>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="button"
            className="admin-btn admin-btn-secondary"
            onClick={loadData}
            disabled={loading}
            title="Yenilə"
          >
            <RefreshCw size={17} />
          </button>

          <button
            type="button"
            className="admin-btn"
            onClick={openCreate}
          >
            <Plus size={18} />
            Yeni layihə
          </button>
        </div>
      </div>

      {error && (
        <div
          className="admin-dashboard-error"
          style={{ marginBottom: 16 }}
        >
          {error}
        </div>
      )}

      {/* LAYİHƏLƏR */}
      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />

            <input
              className="admin-input"
              placeholder="Layihə axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span className="admin-muted-text">
            {projects.length} layihə
          </span>
        </div>

        {loading ? (
          <div className="admin-empty">
            Layihələr yüklənir...
          </div>
        ) : (
          <div className="admin-project-grid">
            {filteredProjects.map((project) => {
              const id = getProjectId(project);

              const categoryName =
                project.categoryAz ||
                project.category?.name ||
                project.category ||
                "";

              const projectTitle =
                project.titleAz || project.title || "";

              const projectDescription =
                project.descriptionAz ||
                project.description ||
                "";

              return (
                <article
                  className="admin-project-card"
                  key={id}
                >
                  <div className="admin-project-image">
                    {(project.imageUrl || project.image) && (
                      <img
                        src={project.imageUrl || project.image}
                        alt={projectTitle || "Layihə"}
                      />
                    )}

                    <span>
                      {categoryName || "Kateqoriya yoxdur"}
                    </span>
                  </div>

                  <div className="admin-project-info">
                    <h3>{projectTitle}</h3>
                    <p>{projectDescription}</p>

                    <div className="admin-item-actions">
                      <button
                        type="button"
                        className="admin-btn admin-btn-secondary"
                        onClick={() => openEdit(project)}
                      >
                        <Pencil size={15} />
                        Redaktə
                      </button>

                      <button
                        type="button"
                        className="admin-btn admin-btn-danger"
                        onClick={() => handleDelete(project)}
                      >
                        <Trash2 size={15} />
                        Sil
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {filteredProjects.length === 0 && (
              <div className="admin-empty">
                {projects.length
                  ? "Axtarışa uyğun layihə tapılmadı."
                  : "Hələ layihə əlavə edilməyib."}
              </div>
            )}
          </div>
        )}
      </div>

      {/* LAYİHƏ YARAT / REDAKTƏ MODALI */}
      {modalOpen && (
        <div className="admin-modal-backdrop">
          <form
            className="admin-modal"
            onSubmit={saveProject}
          >
            <div className="admin-modal-header">
              <div>
                <h2>
                  {editingId !== null
                    ? "Layihəni redaktə et"
                    : "Yeni layihə"}
                </h2>

                <p>
                  Layihənin məlumatlarını daxil edin.
                </p>
              </div>

              <button
                type="button"
                className="admin-icon-btn"
                onClick={closeModal}
                aria-label="Bağla"
              >
                <X size={21} />
              </button>
            </div>

            {error && (
              <div
                className="admin-dashboard-error"
                style={{ marginBottom: 16 }}
              >
                {error}
              </div>
            )}

            <div className="admin-form-grid">
              <div className="admin-form-group admin-form-full">
                <label>Layihənin adı (AZ) *</label>
                <input
                  className="admin-input"
                  value={form.title}
                  onChange={(e) =>
                    updateField("title", e.target.value)
                  }
                  placeholder="Layihənin adı"
                  required
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Project title (EN)</label>
                <input
                  className="admin-input"
                  value={form.titleEn}
                  onChange={(e) =>
                    updateField("titleEn", e.target.value)
                  }
                  placeholder="Project title"
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Alt başlıq (AZ)</label>
                <input
                  className="admin-input"
                  value={form.subtitle}
                  onChange={(e) =>
                    updateField("subtitle", e.target.value)
                  }
                  placeholder="Layihənin qısa şüarı"
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Subtitle (EN)</label>
                <input
                  className="admin-input"
                  value={form.subtitleEn}
                  onChange={(e) =>
                    updateField("subtitleEn", e.target.value)
                  }
                  placeholder="Project subtitle"
                />
              </div>

              {/* KATEQORİYA SEÇİMİ */}
              <div className="admin-form-group admin-form-full">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
                  <label>Kateqoriya *</label>

                  <button
                    type="button"
                    className="admin-btn admin-btn-secondary"
                    onClick={() => {
                      setCategoryError("");
                      setCategoryName("");
                      setCategoryNameEn("");
                      setCategoryModalOpen(true);
                    }}
                  >
                    <Plus size={15} />
                    Kateqoriya əlavə et
                  </button>
                </div>

                <select
                  className="admin-select"
                  value={form.categoryId}
                  onChange={(e) =>
                    updateField("categoryId", e.target.value)
                  }
                  required
                >
                  <option value="">
                    Kateqoriya seçin
                  </option>

                  {categories.map((category) => (
                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Qısa təsvir (AZ)</label>
                <textarea
                  className="admin-textarea"
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    updateField("description", e.target.value)
                  }
                  placeholder="Layihə haqqında məlumat..."
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Project description (EN)</label>
                <textarea
                  className="admin-textarea"
                  rows={4}
                  value={form.descriptionEn}
                  onChange={(e) =>
                    updateField("descriptionEn", e.target.value)
                  }
                  placeholder="Project description..."
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Layihənin məqsədi (AZ)</label>
                <textarea
                  className="admin-textarea admin-long-textarea"
                  rows={5}
                  value={form.mission}
                  onChange={(e) =>
                    updateField("mission", e.target.value)
                  }
                  placeholder="Layihənin əsas məqsədi..."
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Project mission (EN)</label>
                <textarea
                  className="admin-textarea admin-long-textarea"
                  rows={5}
                  value={form.missionEn}
                  onChange={(e) =>
                    updateField("missionEn", e.target.value)
                  }
                  placeholder="Main objective of the project..."
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Əsas fəaliyyətlər (AZ)</label>
                <textarea
                  className="admin-textarea"
                  rows={5}
                  value={form.activities}
                  onChange={(e) =>
                    updateField("activities", e.target.value)
                  }
                  placeholder={
                    "Hər fəaliyyəti yeni sətirdə yazın.\nAğacəkmə aksiyaları\nMaarifləndirmə tədbirləri"
                  }
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Main activities (EN)</label>
                <textarea
                  className="admin-textarea"
                  rows={5}
                  value={form.activitiesEn}
                  onChange={(e) =>
                    updateField("activitiesEn", e.target.value)
                  }
                  placeholder={
                    "Enter each activity on a new line.\nTree planting activities\nAwareness events"
                  }
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Layihə şəkli</label>
                <ImageUploader
                  images={form.images}
                  onChange={(images) =>
                    updateField("images", images)
                  }
                  multiple={false}
                />
              </div>
            </div>

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-btn admin-btn-secondary"
                onClick={closeModal}
                disabled={saving}
              >
                Ləğv et
              </button>

              <button
                type="submit"
                className="admin-btn"
                disabled={saving}
              >
                {saving
                  ? "Yadda saxlanılır..."
                  : "Yadda saxla"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* AYRICA KATEQORİYA MODALI */}
      {categoryModalOpen && (
        <div
          className="admin-modal-backdrop"
          style={{ zIndex: 1100 }}
        >
          <form
            className="admin-modal"
            onSubmit={saveCategory}
            style={{ maxWidth: 500 }}
          >
            <div className="admin-modal-header">
              <div>
                <h2>Yeni kateqoriya</h2>
                <p>
                  Kateqoriyanın hər iki dildə adını daxil edin.
                </p>
              </div>

              <button
                type="button"
                className="admin-icon-btn"
                onClick={closeCategoryModal}
                aria-label="Bağla"
                disabled={categorySaving}
              >
                <X size={21} />
              </button>
            </div>

            {categoryError && (
              <div
                className="admin-dashboard-error"
                style={{ marginBottom: 16 }}
              >
                {categoryError}
              </div>
            )}

            <div className="admin-form-grid">
              <div className="admin-form-group admin-form-full">
                <label>Kateqoriya adı (AZ) *</label>
                <input
                  className="admin-input"
                  value={categoryName}
                  onChange={(e) =>
                    setCategoryName(e.target.value)
                  }
                  placeholder="Məsələn: Ağacəkmə aksiyaları"
                  required
                  autoFocus
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Category name (EN) *</label>
                <input
                  className="admin-input"
                  value={categoryNameEn}
                  onChange={(e) =>
                    setCategoryNameEn(e.target.value)
                  }
                  placeholder="Example: Tree Planting Campaigns"
                  required
                />
              </div>
            </div>

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-btn admin-btn-secondary"
                onClick={closeCategoryModal}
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
                  ? "Əlavə edilir..."
                  : "Yadda saxla"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default AdminProjects;