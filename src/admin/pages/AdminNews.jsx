
import React, { useState } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";
import ImageUploader from "../components/ImageUploader";

const initialNews = [
  {
    id: 1,
    titleAz: "EcoHub yeni ağacəkmə layihəsinə start verdi",
    titleEn: "EcoHub Launches a New Tree Planting Project",
    category: "Ekologiya",
    date: "2026-10-15",
    descriptionAz: "Yeni ağacəkmə təşəbbüsü həyata keçirilir.",
    descriptionEn: "A new tree planting initiative is underway.",
    images: ["/images/project-trees.webp"]
  }
];

const emptyForm = {
  titleAz: "",
  titleEn: "",
  category: "",
  date: "",
  descriptionAz: "",
  descriptionEn: "",
  images: []
};

function AdminNews() {
  const [news, setNews] = useState(initialNews);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({ ...item });
    setModalOpen(true);
  };

  const saveNews = (event) => {
    event.preventDefault();

    if (!form.titleAz.trim() || !form.titleEn.trim()) return;

    if (editingId) {
      setNews((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...form, id: editingId } : item
        )
      );
    } else {
      setNews((prev) => [{ ...form, id: Date.now() }, ...prev]);
    }

    setModalOpen(false);
  };

  const deleteNews = (id) => {
    if (window.confirm("Bu xəbəri silmək istədiyinizə əminsiniz?")) {
      setNews((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredNews = news.filter((item) =>
    item.titleAz.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Xəbərlər</h1>
          <p>EcoHub xəbərlərini əlavə et və idarə et.</p>
        </div>

        <button className="admin-btn" onClick={openCreate}>
          <Plus size={18} /> Yeni xəbər
        </button>
      </div>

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
          <span className="admin-muted-text">{news.length} xəbər</span>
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
              {filteredNews.map((item) => (
                <tr key={item.id}>
                  <td>
                    {item.images?.[0] && (
                      <img
                        className="admin-table-image"
                        src={
                          typeof item.images[0] === "string"
                            ? item.images[0]
                            : URL.createObjectURL(item.images[0])
                        }
                        alt={item.titleAz}
                      />
                    )}
                  </td>
                  <td>{item.titleAz}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>
                    <div className="admin-table-actions">
                      <button className="admin-icon-btn" onClick={() => openEdit(item)} title="Redaktə">
                        <Pencil size={17} />
                      </button>
                      <button className="admin-icon-btn danger" onClick={() => deleteNews(item.id)} title="Sil">
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredNews.length === 0 && (
            <div className="admin-empty">Xəbər tapılmadı.</div>
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop">
          <form className="admin-modal" onSubmit={saveNews}>
            <div className="admin-modal-header">
              <div>
                <h2>{editingId ? "Xəbəri redaktə et" : "Yeni xəbər"}</h2>
                <p>Xəbər məlumatlarını daxil et.</p>
              </div>
              <button type="button" className="admin-icon-btn" onClick={() => setModalOpen(false)}>
                <X size={21} />
              </button>
            </div>

            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label>Xəbərin adı (AZ) *</label>
                <input className="admin-input" value={form.titleAz} onChange={(e) => updateField("titleAz", e.target.value)} required />
              </div>

              <div className="admin-form-group">
                <label>News title (EN) *</label>
                <input className="admin-input" value={form.titleEn} onChange={(e) => updateField("titleEn", e.target.value)} required />
              </div>

              <div className="admin-form-group">
                <label>Kateqoriya</label>
                <input className="admin-input" value={form.category} onChange={(e) => updateField("category", e.target.value)} />
              </div>

              <div className="admin-form-group">
                <label>Tarix</label>
                <input type="date" className="admin-input" value={form.date} onChange={(e) => updateField("date", e.target.value)} />
              </div>

              <div className="admin-form-group">
                <label>Qısa məzmun (AZ)</label>
                <textarea className="admin-textarea" value={form.descriptionAz} onChange={(e) => updateField("descriptionAz", e.target.value)} />
              </div>

              <div className="admin-form-group">
                <label>Short content (EN)</label>
                <textarea className="admin-textarea" value={form.descriptionEn} onChange={(e) => updateField("descriptionEn", e.target.value)} />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Xəbər şəkilləri</label>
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

export default AdminNews;
