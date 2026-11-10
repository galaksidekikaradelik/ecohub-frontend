
import React, { useState } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";
import ImageUploader from "../components/ImageUploader";

const initialProjects = [
  {
    id: 1,
    titleAz: "Yaşıl gələcək naminə",
    titleEn: "For a Greener Future",
    category: "Ağacəkmə",
    descriptionAz: "Yaşıllıq sahələrinin genişləndirilməsi.",
    descriptionEn: "Expanding green spaces.",
    descriptionLongAz: "Layihənin Azərbaycan dilində ətraflı məlumatı...",
    descriptionLongEn: "Detailed information about the project...",
    images: ["/images/project-trees.webp"],
  },
  {
    id: 2,
    titleAz: "Tullantılara ikinci həyat",
    titleEn: "A Second Life for Waste",
    category: "Təkrar emal",
    descriptionAz: "Tullantıların düzgün çeşidlənməsi və təkrar emalı.",
    descriptionEn: "Proper waste sorting and recycling.",
    descriptionLongAz: "Layihənin Azərbaycan dilində ətraflı məlumatı...",
    descriptionLongEn: "Detailed information about the project...",
    images: ["/images/project-recycling.webp"],
  },
];

const emptyForm = {
  titleAz: "",
  titleEn: "",
  category: "",
  descriptionAz: "",
  descriptionEn: "",
  descriptionLongAz: "",
  descriptionLongEn: "",
  images: [],
};

function AdminProjects() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredProjects = projects.filter((project) =>
    project.titleAz.toLowerCase().includes(search.toLowerCase())
  );

  // Form sahələrini yeniləmək
  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Yeni layihə yaratmaq
  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setModalOpen(true);
  };

  // Layihəni redaktə etmək
  const openEdit = (project) => {
    setEditingId(project.id);

    setForm({
      ...emptyForm,
      ...project,
      images: project.images || [],
    });

    setModalOpen(true);
  };

  // Layihəni yadda saxlamaq
  const saveProject = (event) => {
    event.preventDefault();

    if (!form.titleAz.trim() || !form.titleEn.trim()) {
      return;
    }

    if (editingId) {
      setProjects((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...form, id: editingId }
            : item
        )
      );
    } else {
      setProjects((prev) => [
        {
          ...form,
          id: Date.now(),
        },
        ...prev,
      ]);
    }

    setModalOpen(false);
    setForm({ ...emptyForm });
    setEditingId(null);
  };

  // Layihəni silmək
  const deleteProject = (id) => {
    if (
      window.confirm(
        "Bu layihəni silmək istədiyinizə əminsiniz?"
      )
    ) {
      setProjects((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  return (
    <section>
      {/* Səhifə başlığı */}
      <div className="admin-page-heading">
        <div>
          <h1>Layihələr</h1>
        </div>

        <button
          type="button"
          className="admin-btn"
          onClick={openCreate}
        >
          <Plus size={18} />
          Yeni layihə
        </button>
      </div>

      {/* Layihələr */}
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

        <div className="admin-project-grid">
          {filteredProjects.map((project) => (
            <article
              className="admin-project-card"
              key={project.id}
            >
              <div className="admin-project-image">
                {project.images?.[0] && (
                  <img
                    src={
                      typeof project.images[0] === "string"
                        ? project.images[0]
                        : URL.createObjectURL(project.images[0])
                    }
                    alt={project.titleAz}
                  />
                )}

                <span>{project.category}</span>
              </div>

              <div className="admin-project-info">
                <h3>{project.titleAz}</h3>
                <p>{project.descriptionAz}</p>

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
                    onClick={() => deleteProject(project.id)}
                  >
                    <Trash2 size={15} />
                    Sil
                  </button>
                </div>
              </div>
            </article>
          ))}

          {filteredProjects.length === 0 && (
            <div className="admin-empty">
              Layihə tapılmadı.
            </div>
          )}
        </div>
      </div>

      {/* Yeni layihə / Redaktə modalı */}
      {modalOpen && (
        <div className="admin-modal-backdrop">
          <form
            className="admin-modal"
            onSubmit={saveProject}
          >
            <div className="admin-modal-header">
              <div>
                <h2>
                  {editingId
                    ? "Layihəni redaktə et"
                    : "Yeni layihə"}
                </h2>

                <p>
                  Layihənin bütün məlumatlarını daxil et.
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
              {/* Layihə adları */}
              <div className="admin-form-group">
                <label>Layihənin adı (AZ) *</label>

                <input
                  className="admin-input"
                  value={form.titleAz}
                  onChange={(e) =>
                    updateField("titleAz", e.target.value)
                  }
                  placeholder="Layihənin Azərbaycan dilində adı"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Project title (EN) *</label>

                <input
                  className="admin-input"
                  value={form.titleEn}
                  onChange={(e) =>
                    updateField("titleEn", e.target.value)
                  }
                  placeholder="Project title in English"
                  required
                />
              </div>

              {/* Kateqoriya */}
              <div className="admin-form-group admin-form-full">
                <label>Kateqoriya</label>

                <input
                  className="admin-input"
                  value={form.category}
                  onChange={(e) =>
                    updateField("category", e.target.value)
                  }
                  placeholder="Məsələn: Ağacəkmə, Təkrar emal..."
                />
              </div>

              {/* Qısa təsvir */}
              <div className="admin-form-group">
                <label>Qısa təsvir (AZ)</label>

                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={form.descriptionAz}
                  onChange={(e) =>
                    updateField("descriptionAz", e.target.value)
                  }
                  placeholder="Layihənin qısa təsviri..."
                />
              </div>

              <div className="admin-form-group">
                <label>Short description (EN)</label>

                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={form.descriptionEn}
                  onChange={(e) =>
                    updateField("descriptionEn", e.target.value)
                  }
                  placeholder="Short project description..."
                />
              </div>

              {/* Ətraflı məlumat */}
              <div className="admin-form-group admin-form-full">
                <label>Ətraflı məlumat (AZ)</label>

                <textarea
                  className="admin-textarea admin-long-textarea"
                  rows={7}
                  value={form.descriptionLongAz}
                  onChange={(e) =>
                    updateField(
                      "descriptionLongAz",
                      e.target.value
                    )
                  }
                  placeholder="Layihənin məqsədi, fəaliyyəti, nəticələri və digər ətraflı məlumatları yaz..."
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Detailed information (EN)</label>

                <textarea
                  className="admin-textarea admin-long-textarea"
                  rows={7}
                  value={form.descriptionLongEn}
                  onChange={(e) =>
                    updateField(
                      "descriptionLongEn",
                      e.target.value
                    )
                  }
                  placeholder="Write the project's goals, activities, results and other detailed information..."
                />
              </div>

              {/* Şəkillər */}
              <div className="admin-form-group admin-form-full">
                <label>Layihə şəkilləri</label>

                <ImageUploader
                  images={form.images}
                  onChange={(images) =>
                    updateField("images", images)
                  }
                />
              </div>
            </div>

            {/* Modal düymələri */}
            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-btn admin-btn-secondary"
                onClick={() => setModalOpen(false)}
              >
                Ləğv et
              </button>

              <button
                type="submit"
                className="admin-btn"
              >
                Yadda saxla
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default AdminProjects;
