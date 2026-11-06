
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
    images: ["/images/project-trees.webp"]
  },
  {
    id: 2,
    titleAz: "Tullantılara ikinci həyat",
    titleEn: "A Second Life for Waste",
    category: "Təkrar emal",
    descriptionAz: "Tullantıların düzgün çeşidlənməsi və təkrar emalı.",
    descriptionEn: "Proper waste sorting and recycling.",
    images: ["/images/project-recycling.webp"]
  }
];

const emptyForm = {
  titleAz: "",
  titleEn: "",
  category: "",
  descriptionAz: "",
  descriptionEn: "",
  images: []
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

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditingId(project.id);
    setForm({ ...project });
    setModalOpen(true);
  };

  const saveProject = (event) => {
    event.preventDefault();

    if (!form.titleAz.trim() || !form.titleEn.trim()) return;

    if (editingId) {
      setProjects((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...form, id: editingId } : item
        )
      );
    } else {
      setProjects((prev) => [
        { ...form, id: Date.now() },
        ...prev
      ]);
    }

    setModalOpen(false);
  };

  const deleteProject = (id) => {
    if (window.confirm("Bu layihəni silmək istədiyinizə əminsiniz?")) {
      setProjects((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Layihələr</h1>
          <p>EcoHub layihələrini əlavə et və idarə et.</p>
        </div>

        <button className="admin-btn" onClick={openCreate}>
          <Plus size={18} /> Yeni layihə
        </button>
      </div>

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
          <span className="admin-muted-text">{projects.length} layihə</span>
        </div>

        <div className="admin-project-grid">
          {filteredProjects.map((project) => (
            <article className="admin-project-card" key={project.id}>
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
                    className="admin-btn admin-btn-secondary"
                    onClick={() => openEdit(project)}
                  >
                    <Pencil size={15} /> Redaktə
                  </button>

                  <button
                    className="admin-btn admin-btn-danger"
                    onClick={() => deleteProject(project.id)}
                  >
                    <Trash2 size={15} /> Sil
                  </button>
                </div>
              </div>
            </article>
          ))}

          {filteredProjects.length === 0 && (
            <div className="admin-empty">Layihə tapılmadı.</div>
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop">
          <form className="admin-modal" onSubmit={saveProject}>
            <div className="admin-modal-header">
              <div>
                <h2>{editingId ? "Layihəni redaktə et" : "Yeni layihə"}</h2>
                <p>Layihənin məlumatlarını daxil et.</p>
              </div>
              <button type="button" className="admin-icon-btn" onClick={() => setModalOpen(false)}>
                <X size={21} />
              </button>
            </div>

            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label>Layihənin adı (AZ) *</label>
                <input className="admin-input" value={form.titleAz} onChange={(e) => updateField("titleAz", e.target.value)} required />
              </div>

              <div className="admin-form-group">
                <label>Project title (EN) *</label>
                <input className="admin-input" value={form.titleEn} onChange={(e) => updateField("titleEn", e.target.value)} required />
              </div>

              <div className="admin-form-group">
                <label>Kateqoriya</label>
                <input className="admin-input" value={form.category} onChange={(e) => updateField("category", e.target.value)} />
              </div>

              <div className="admin-form-group">
                <label>Qısa təsvir (AZ)</label>
                <textarea className="admin-textarea" value={form.descriptionAz} onChange={(e) => updateField("descriptionAz", e.target.value)} />
              </div>

              <div className="admin-form-group">
                <label>Short description (EN)</label>
                <textarea className="admin-textarea" value={form.descriptionEn} onChange={(e) => updateField("descriptionEn", e.target.value)} />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Layihə şəkilləri</label>
                <ImageUploader images={form.images} onChange={(images) => updateField("images", images)} />
              </div>
            </div>

            <div className="admin-modal-actions">
              <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setModalOpen(false)}>Ləğv et</button>
              <button type="submit" className="admin-btn">Yadda saxla</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default AdminProjects;
