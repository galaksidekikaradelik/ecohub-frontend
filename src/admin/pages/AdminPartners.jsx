
import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, Search } from "lucide-react";
import ImageUploader from "../components/ImageUploader";

const initialPartners = [
  {
    id: 1,
    name: "Eco Partner",
    website: "https://example.com",
    descriptionAz: "Ekoloji təşəbbüslərin tərəfdaşı.",
    descriptionEn: "A partner in environmental initiatives.",
    logo: []
  }
];

const emptyForm = {
  name: "",
  website: "",
  descriptionAz: "",
  descriptionEn: "",
  logo: []
};

function AdminPartners() {
  const [partners, setPartners] = useState(initialPartners);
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

  const openEdit = (partner) => {
    setEditingId(partner.id);
    setForm({ ...partner });
    setModalOpen(true);
  };

  const savePartner = (event) => {
    event.preventDefault();

    if (!form.name.trim()) return;

    if (editingId) {
      setPartners((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...form, id: editingId } : item
        )
      );
    } else {
      setPartners((prev) => [{ ...form, id: Date.now() }, ...prev]);
    }

    setModalOpen(false);
  };

  const deletePartner = (id) => {
    if (window.confirm("Bu tərəfdaşı silmək istədiyinizə əminsiniz?")) {
      setPartners((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredPartners = partners.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Tərəfdaşlar</h1>
          <p>EcoHub tərəfdaşlarını idarə et.</p>
        </div>

        <button className="admin-btn" onClick={openCreate}>
          <Plus size={18} /> Yeni tərəfdaş
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              className="admin-input"
              placeholder="Tərəfdaş axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="admin-muted-text">{partners.length} tərəfdaş</span>
        </div>

        <div className="admin-partner-grid">
          {filteredPartners.map((partner) => (
            <article className="admin-partner-card" key={partner.id}>
              <div className="admin-partner-logo">
                {partner.logo?.[0] ? (
                  <img
                    src={
                      typeof partner.logo[0] === "string"
                        ? partner.logo[0]
                        : URL.createObjectURL(partner.logo[0])
                    }
                    alt={partner.name}
                  />
                ) : (
                  <span>{partner.name.charAt(0)}</span>
                )}
              </div>

              <h3>{partner.name}</h3>
              <p>{partner.descriptionAz}</p>

              {partner.website && (
                <a href={partner.website} target="_blank" rel="noreferrer">
                  Veb-sayt
                </a>
              )}

              <div className="admin-item-actions">
                <button className="admin-btn admin-btn-secondary" onClick={() => openEdit(partner)}>
                  <Pencil size={15} /> Redaktə
                </button>
                <button className="admin-btn admin-btn-danger" onClick={() => deletePartner(partner.id)}>
                  <Trash2 size={15} /> Sil
                </button>
              </div>
            </article>
          ))}

          {filteredPartners.length === 0 && (
            <div className="admin-empty">Tərəfdaş tapılmadı.</div>
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="admin-modal-backdrop">
          <form className="admin-modal" onSubmit={savePartner}>
            <div className="admin-modal-header">
              <div>
                <h2>{editingId ? "Tərəfdaşı redaktə et" : "Yeni tərəfdaş"}</h2>
                <p>Tərəfdaş məlumatlarını daxil et.</p>
              </div>
              <button type="button" className="admin-icon-btn" onClick={() => setModalOpen(false)}>
                <X size={21} />
              </button>
            </div>

            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label>Tərəfdaşın adı *</label>
                <input className="admin-input" value={form.name} onChange={(e) => updateField("name", e.target.value)} required />
              </div>

              <div className="admin-form-group">
                <label>Veb-sayt</label>
                <input type="url" className="admin-input" placeholder="https://" value={form.website} onChange={(e) => updateField("website", e.target.value)} />
              </div>

              <div className="admin-form-group">
                <label>Təsvir (AZ)</label>
                <textarea className="admin-textarea" value={form.descriptionAz} onChange={(e) => updateField("descriptionAz", e.target.value)} />
              </div>

              <div className="admin-form-group">
                <label>Description (EN)</label>
                <textarea className="admin-textarea" value={form.descriptionEn} onChange={(e) => updateField("descriptionEn", e.target.value)} />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Tərəfdaş loqosu</label>
                <ImageUploader
                  images={form.logo}
                  multiple={false}
                  onChange={(logo) => updateField("logo", logo)}
                />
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

export default AdminPartners;
