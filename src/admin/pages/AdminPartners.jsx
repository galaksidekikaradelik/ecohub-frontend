import React, { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Search,
  ExternalLink,
} from "lucide-react";

import ImageUploader from "../components/ImageUploader";

import {
  getAdminPartners,
  createPartner,
  updatePartner,
  deletePartner as deletePartnerApi,
} from "../../services/partnerService";

const emptyForm = {
  name: "",
  website: "",
  logo: [],
};

function AdminPartners() {
  const [partners, setPartners] = useState([]);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Backend-dən tərəfdaşları yüklə
  const fetchPartners = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminPartners();
      setPartners(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Partners yüklənmə xətası:", err);
      setError(
        err.response?.data?.message ||
          "Tərəfdaşları yükləmək mümkün olmadı."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPartners();
  }, []);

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
    setError("");
    setModalOpen(true);
  };

  // Tərəfdaşı redaktə etmək
  const openEdit = (partner) => {
    setEditingId(partner.id);

    setForm({
      name: partner.name || "",
      website: partner.websiteUrl || "",
      logo: partner.logoUrl ? [partner.logoUrl] : [],
    });

    setError("");
    setModalOpen(true);
  };

  // Formu bağlamaq
  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
  };

  // Tərəfdaşı yadda saxlamaq
  const savePartner = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      alert("Tərəfdaşın adını daxil et.");
      return;
    }

    const selectedLogo = form.logo?.[0];

    const logoFile =
      selectedLogo instanceof File ? selectedLogo : null;

    // Yeni tərəfdaş üçün loqo mütləqdir
    if (!editingId && !logoFile) {
      alert("Tərəfdaşın loqosunu əlavə et.");
      return;
    }

    // Mövcud loqo URL-dirsə, onu saxla
    const existingLogoUrl =
      typeof selectedLogo === "string" ? selectedLogo : null;

    const partnerData = {
      name: form.name.trim(),
      websiteUrl: form.website.trim() || null,
      logoUrl: existingLogoUrl,
    };

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await updatePartner(editingId, partnerData, logoFile);
      } else {
        await createPartner(partnerData, logoFile);
      }

      await fetchPartners();

      setModalOpen(false);
      setEditingId(null);
      setForm({ ...emptyForm });
    } catch (err) {
      console.error("Partner yadda saxlama xətası:", err);

      setError(
        err.response?.data?.message ||
          "Tərəfdaşı yadda saxlamaq mümkün olmadı."
      );
    } finally {
      setSaving(false);
    }
  };

  // Tərəfdaşı silmək
  const deletePartner = async (id) => {
    if (
      !window.confirm(
        "Bu tərəfdaşı silmək istədiyinizə əminsiniz?"
      )
    ) {
      return;
    }

    try {
      setError("");

      await deletePartnerApi(id);

      setPartners((prev) =>
        prev.filter((item) => item.id !== id)
      );
    } catch (err) {
      console.error("Partner silinmə xətası:", err);

      setError(
        err.response?.data?.message ||
          "Tərəfdaşı silmək mümkün olmadı."
      );
    }
  };

  // Şəkil mənbəyi
  const getImageSrc = (image) => {
    if (typeof image === "string") return image;

    if (image instanceof File) {
      return URL.createObjectURL(image);
    }

    return "";
  };

  // Axtarış
  const filteredPartners = partners.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase())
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

        {error && (
          <div className="admin-error">
            {error}
          </div>
        )}

        {loading ? (
          <div className="admin-empty">
            Tərəfdaşlar yüklənir...
          </div>
        ) : (
          <div className="admin-partner-grid">
            {filteredPartners.map((partner) => (
              <article
                className="admin-partner-card"
                key={partner.id}
              >
                <div className="admin-partner-logo">
                  {partner.logoUrl ? (
                    <img
                      src={partner.logoUrl}
                      alt={partner.name}
                    />
                  ) : (
                    <span>
                      {partner.name?.charAt(0)}
                    </span>
                  )}
                </div>

                <h3>{partner.name}</h3>

                {partner.websiteUrl && (
                  <a
                    className="admin-partner-website"
                    href={partner.websiteUrl}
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
                {search
                  ? "Tərəfdaş tapılmadı."
                  : "Hələ tərəfdaş əlavə edilməyib."}
              </div>
            )}
          </div>
        )}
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

                <p>
                  Tərəfdaşın loqosunu və veb-saytını daxil et.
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
                <label>Tərəfdaş loqosu *</label>

                <ImageUploader
                  images={form.logo}
                  multiple={false}
                  onChange={(logo) =>
                    updateField("logo", logo)
                  }
                />
              </div>
            </div>

            {error && (
              <div className="admin-error">
                {error}
              </div>
            )}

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
    </section>
  );
}

export default AdminPartners;