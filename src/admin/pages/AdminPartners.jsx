
import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, Search, ExternalLink } from "lucide-react";
import ImageUploader from "../components/ImageUploader";

const initialPartners = [
  {
    id: 1,
    name: "Eco Partner",
    website: "https://example.com",
    logo: [],
  },
];

const emptyForm = {
  name: "",
  website: "",
  logo: [],
};

function AdminPartners() {
  const [partners, setPartners] = useState(initialPartners);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Yeni tərəfdaş
  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setModalOpen(true);
  };

  // Tərəfdaşı redaktə etmək
  const openEdit = (partner) => {
    setEditingId(partner.id);
    setForm({
      ...emptyForm,
      ...partner,
      logo: partner.logo || [],
    });
    setModalOpen(true);
  };

  // Tərəfdaşı yadda saxlamaq
  const savePartner = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      alert("Tərəfdaşın adını daxil et.");
      return;
    }

    if (editingId) {
      setPartners((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...form, id: editingId }
            : item
        )
      );
    } else {
      setPartners((prev) => [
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

  // Tərəfdaşı silmək
  const deletePartner = (id) => {
    if (
      window.confirm("Bu tərəfdaşı silmək istədiyinizə əminsiniz?")
    ) {
      setPartners((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  // Şəkil mənbəyi
  const getImageSrc = (image) => {
    if (typeof image === "string") return image;
    if (image instanceof File) return URL.createObjectURL(image);
    return "";
  };

  // Axtarış
  const filteredPartners = partners.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Tərəfdaşlar</h1>
        </div>

        <button
          type="button"
          className="admin-btn"
          onClick={openCreate}
        >
          <Plus size={18} />
          Yeni tərəfdaş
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

          <span className="admin-muted-text">
            {partners.length} tərəfdaş
          </span>
        </div>

        <div className="admin-partner-grid">
          {filteredPartners.map((partner) => (
            <article
              className="admin-partner-card"
              key={partner.id}
            >
              <div className="admin-partner-logo">
                {partner.logo?.[0] ? (
                  <img
                    src={getImageSrc(partner.logo[0])}
                    alt={partner.name}
                  />
                ) : (
                  <span>{partner.name.charAt(0)}</span>
                )}
              </div>

              <h3>{partner.name}</h3>

              {partner.website && (
                <a
                  className="admin-partner-website"
                  href={partner.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={14} />
                  Veb-sayta keç
                </a>
              )}

              <div className="admin-item-actions">
                <button
                  type="button"
                  className="admin-btn admin-btn-secondary"
                  onClick={() => openEdit(partner)}
                >
                  <Pencil size={15} />
                  Redaktə
                </button>

                <button
                  type="button"
                  className="admin-btn admin-btn-danger"
                  onClick={() => deletePartner(partner.id)}
                >
                  <Trash2 size={15} />
                  Sil
                </button>
              </div>
            </article>
          ))}

          {filteredPartners.length === 0 && (
            <div className="admin-empty">
              Tərəfdaş tapılmadı.
            </div>
          )}
        </div>
      </div>

      {/* Tərəfdaş əlavə etmək / redaktə etmək */}
      {modalOpen && (
        <div className="admin-modal-backdrop">
          <form
            className="admin-modal"
            onSubmit={savePartner}
          >
            <div className="admin-modal-header">
              <div>
                <h2>
                  {editingId
                    ? "Tərəfdaşı redaktə et"
                    : "Yeni tərəfdaş"}
                </h2>

                <p>Tərəfdaşın loqosunu və veb-saytını daxil et.</p>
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
              <div className="admin-form-group admin-form-full">
                <label>Tərəfdaşın adı *</label>

                <input
                  className="admin-input"
                  value={form.name}
                  onChange={(e) =>
                    updateField("name", e.target.value)
                  }
                  placeholder="Məsələn: ADA University"
                  required
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Veb-sayt ünvanı</label>

                <input
                  type="url"
                  className="admin-input"
                  placeholder="https://example.com"
                  value={form.website}
                  onChange={(e) =>
                    updateField("website", e.target.value)
                  }
                />
              </div>

              <div className="admin-form-group admin-form-full">
                <label>Tərəfdaş loqosu</label>

                <ImageUploader
                  images={form.logo}
                  multiple={false}
                  onChange={(logo) =>
                    updateField("logo", logo)
                  }
                />
              </div>
            </div>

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

export default AdminPartners;
