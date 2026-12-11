
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Mail,
  Trash2,
  Eye,
  RefreshCw,
  X,
  User,
  Calendar,
  MessageSquare,
  ExternalLink,
} from "lucide-react";

import {
  getContactMessages,
  getContactMessageById,
  deleteContactMessage,
} from "../../services/contactService";

import "../../style/admin/contact.css";

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleString("az-AZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.response?.data ||
  error?.message ||
  fallback;

const AdminContacts = () => {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState("");
  const [detailError, setDetailError] = useState("");

  const [deleteLoading, setDeleteLoading] = useState(null);

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getContactMessages();

      const messageList = Array.isArray(response)
        ? response
        : Array.isArray(response?.content)
        ? response.content
        : Array.isArray(response?.data)
        ? response.data
        : [];

      const sortedMessages = [...messageList].sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();

        return dateB - dateA;
      });

      setMessages(sortedMessages);
    } catch (err) {
      console.error("Contact messages fetch error:", err);
      setError(
        getErrorMessage(err, "Mesajları yükləmək mümkün olmadı.")
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return messages;

    return messages.filter((message) =>
      [
        message.fullName,
        message.email,
        message.subject,
        message.message,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      )
    );
  }, [messages, search]);

  const openMessage = async (message) => {
    setSelectedMessage(message);
    setDetailLoading(true);
    setDetailError("");

    try {
      const detail = await getContactMessageById(message.id);

      if (detail) {
        setSelectedMessage((current) =>
          current?.id === message.id ? detail : current
        );
      }
    } catch (err) {
      console.error("Contact message detail error:", err);
      setDetailError(
        getErrorMessage(err, "Mesaj detalları yüklənə bilmədi.")
      );
    } finally {
      setDetailLoading(false);
    }
  };

  const handleDelete = async (message) => {
    const confirmed = window.confirm(
      `"${message.fullName}" tərəfindən göndərilən mesajı silmək istəyirsiniz?`
    );

    if (!confirmed) return;

    try {
      setDeleteLoading(message.id);

      await deleteContactMessage(message.id);

      setMessages((previous) =>
        previous.filter((item) => item.id !== message.id)
      );

      setSelectedMessage((current) =>
        current?.id === message.id ? null : current
      );
    } catch (err) {
      console.error("Contact message delete error:", err);
      alert(
        getErrorMessage(err, "Mesaj silinərkən xəta baş verdi.")
      );
    } finally {
      setDeleteLoading(null);
    }
  };

  return (
    <div className="admin-page admin-contacts-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-page-eyebrow">İSTİFADƏÇİLƏR</span>
          <h1>Əlaqə mesajları</h1>
          <p>
            Sayt vasitəsilə göndərilən müraciətləri və mesajları idarə edin.
          </p>
        </div>

        <button
          type="button"
          className="admin-button admin-button-secondary"
          onClick={fetchMessages}
          disabled={loading}
        >
          <RefreshCw size={17} className={loading ? "spin" : ""} />
          Yenilə
        </button>
      </div>

      <div className="admin-contacts-summary">
        <div className="admin-contacts-summary-icon">
          <Mail size={22} />
        </div>

        <div>
          <span>Ümumi mesaj sayı</span>
          <strong>{messages.length}</strong>
        </div>
      </div>

      <div className="admin-card admin-contacts-card">
        <div className="admin-contacts-toolbar">
          <div>
            <h2>Gələn mesajlar</h2>
            <p>{filteredMessages.length} mesaj göstərilir</p>
          </div>

          <div className="admin-contacts-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Ad, email və ya mövzu üzrə axtar..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Axtarışı təmizlə"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {error ? (
          <div className="admin-contacts-state">
            <p>{String(error)}</p>
            <button type="button" onClick={fetchMessages}>
              Yenidən cəhd et
            </button>
          </div>
        ) : loading ? (
          <div className="admin-contacts-state">
            <RefreshCw className="spin" size={25} />
            <p>Mesajlar yüklənir...</p>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="admin-contacts-state">
            <div className="admin-contacts-empty-icon">
              <Mail size={28} />
            </div>

            <h3>{search ? "Nəticə tapılmadı" : "Hələ mesaj yoxdur"}</h3>

            <p>
              {search
                ? "Axtarış kriteriyalarını dəyişərək yenidən yoxlayın."
                : "Sayt vasitəsilə göndərilən mesajlar burada görünəcək."}
            </p>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table admin-contacts-table">
              <thead>
                <tr>
                  <th>Göndərən</th>
                  <th>Mövzu</th>
                  <th>Tarix</th>
                  <th className="admin-contacts-actions-heading">
                    Əməliyyatlar
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredMessages.map((message) => (
                  <tr key={message.id}>
                    <td>
                      <div className="admin-contact-sender">
                        <div className="admin-contact-avatar">
                          {(message.fullName || "?")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>{message.fullName || "Adsız"}</strong>
                          <span>{message.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="admin-contact-subject">
                        {message.subject || "Mövzu qeyd edilməyib"}
                      </div>

                      <span className="admin-contact-preview">
                        {message.message || ""}
                      </span>
                    </td>

                    <td className="admin-contact-date">
                      {formatDate(message.createdAt)}
                    </td>

                    <td>
                      <div className="admin-table-actions">
                        <button
                          type="button"
                          className="admin-icon-btn"
                          title="Mesajı oxu"
                          onClick={() => openMessage(message)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          className="admin-icon-btn admin-icon-btn-danger"
                          title="Mesajı sil"
                          onClick={() => handleDelete(message)}
                          disabled={deleteLoading === message.id}
                        >
                          {deleteLoading === message.id ? (
                            <RefreshCw size={17} className="spin" />
                          ) : (
                            <Trash2 size={17} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedMessage && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="admin-modal admin-contact-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-header">
              <div>
                <span className="admin-page-eyebrow">MESAJ DETALLARI</span>
                <h2>{selectedMessage.subject || "Əlaqə mesajı"}</h2>
              </div>

              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => setSelectedMessage(null)}
                aria-label="Modalı bağla"
              >
                <X size={20} />
              </button>
            </div>

            {detailLoading && (
              <div className="admin-contact-detail-loading">
                <RefreshCw size={16} className="spin" />
                Məlumatlar yüklənir...
              </div>
            )}

            {detailError && (
              <div className="admin-contacts-state">
                <p>{detailError}</p>
              </div>
            )}

            <div className="admin-contact-meta">
              <div className="admin-contact-meta-icon">
                <User size={19} />
              </div>

              <div>
                <strong>{selectedMessage.fullName || "Adsız"}</strong>
                <a href={`mailto:${selectedMessage.email}`}>
                  {selectedMessage.email}
                </a>
              </div>
            </div>

            <div className="admin-contact-meta">
              <div className="admin-contact-meta-icon">
                <Calendar size={19} />
              </div>

              <div>
                <span>Göndərilmə tarixi</span>
                <strong>{formatDate(selectedMessage.createdAt)}</strong>
              </div>
            </div>

            <div className="admin-contact-message-content">
              <div className="admin-contact-message-label">
                <MessageSquare size={17} />
                Mesaj
              </div>

              <p>{selectedMessage.message || "Mesaj məzmunu yoxdur."}</p>
            </div>

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-button admin-button-secondary"
                onClick={() => setSelectedMessage(null)}
              >
                Bağla
              </button>

              <a
                className="admin-button admin-button-primary"
                href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                  `Re: ${selectedMessage.subject || "Əlaqə mesajı"}`
                )}`}
              >
                Cavab yaz
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminContacts;
