
import React, { useState } from "react";
import { Award, Search } from "lucide-react";
import {
  getCertificates,
  updateCertificate,
} from "../data/volunteerStorage";

function AdminCertificates() {
  const [certificates, setCertificates] = useState(getCertificates);
  const [search, setSearch] = useState("");

  const toggleCertificate = (id, checked) => {
    updateCertificate(id, {
      certificateGiven: checked,
      status: checked ? "given" : "pending",
      givenAt: checked ? new Date().toISOString() : null,
    });

    setCertificates(getCertificates());
  };

  const filtered = certificates.filter((item) =>
    (item.name || "").toLowerCase().includes(search.toLowerCase())
  );

  const waitingCount = certificates.filter(
    (item) => !item.certificateGiven
  ).length;

  const givenCount = certificates.filter(
    (item) => item.certificateGiven
  ).length;

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <h1>Sertifikatlar</h1>
        </div>
      </div>

      <div className="admin-stat-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon orange">
            <Award />
          </div>
          <span>Sertifikat gözləyənlər</span>
          <strong>{waitingCount}</strong>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <Award />
          </div>
          <span>Sertifikat verilənlər</span>
          <strong>{givenCount}</strong>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              className="admin-input"
              placeholder="Könüllü axtar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ad soyad</th>
                <th>E-poçt</th>
                <th>Komanda</th>
                <th>Fəaliyyətin bitmə tarixi</th>
                <th>Sertifikat verilib?</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.team}</td>
                  <td>{item.completedDate || item.completedAt || "—"}</td>

                  <td>
                    <label className="admin-check-label">
                      <input
                        type="checkbox"
                        checked={Boolean(item.certificateGiven)}
                        onChange={(e) =>
                          toggleCertificate(item.id, e.target.checked)
                        }
                      />

                      {item.certificateGiven ? "Verilib" : "Gözləyir"}
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="admin-empty">
              Sertifikat gözləyən könüllü yoxdur.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminCertificates;
