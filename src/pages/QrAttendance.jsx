
import React, { useState } from "react";
import { Leaf, Clock, CheckCircle, LogIn, LogOut } from "lucide-react";

import { recordQrAttendance } from "../admin/data/volunteerStorage";
import "../style/page/qrAttendance.css";

function QrAttendance() {
  const [fullName, setFullName] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setResult({
        success: false,
        message: "Zəhmət olmasa ad və soyadınızı daxil edin.",
      });
      return;
    }

    setLoading(true);

    try {
      const response = recordQrAttendance(fullName);

      setResult(response);

      if (response.success) {
        setFullName("");
      }
    } catch (error) {
      console.error("QR attendance error:", error);

      setResult({
        success: false,
        message: "Əməliyyat zamanı xəta baş verdi. Yenidən cəhd edin.",
      });
    } finally {
      setLoading(false);
    }
  };

  const currentTime = new Date().toLocaleTimeString("az-AZ", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const currentDate = new Date().toLocaleDateString("az-AZ", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="qr-attendance-page">
      <div className="qr-attendance-card">
        <div className="qr-attendance-logo">
          <div className="qr-logo-icon">
            <Leaf size={27} />
          </div>

          <span>EcoHub</span>
        </div>

        <div className="qr-attendance-intro">
          <span className="qr-eyebrow">KÖNÜLLÜ SİSTEMİ</span>

          <h1>Davamiyyət qeydiyyatı</h1>

          <p>
            Giriş və çıxış vaxtınızı qeyd etmək üçün
            adınızı və soyadınızı daxil edin.
          </p>
        </div>

        <div className="qr-time-card">
          <div className="qr-time-icon">
            <Clock size={21} />
          </div>

          <div>
            <strong>{currentTime}</strong>
            <span>{currentDate}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="qr-attendance-form">
          <label htmlFor="volunteer-full-name">
            Ad və soyad
          </label>

          <input
            id="volunteer-full-name"
            type="text"
            placeholder="Məsələn: Aysel Məmmədova"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setResult(null);
            }}
            autoComplete="name"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="qr-submit-btn"
          >
            {loading ? (
              "Gözləyin..."
            ) : (
              <>
                <CheckCircle size={19} />
                Davamiyyəti təsdiqlə
              </>
            )}
          </button>
        </form>

        {result && (
          <div
            className={`qr-result ${
              result.success ? "qr-result-success" : "qr-result-error"
            }`}
            role="status"
          >
            <div className="qr-result-icon">
              {result.success ? (
                result.action === "checkin" ? (
                  <LogIn size={23} />
                ) : (
                  <LogOut size={23} />
                )
              ) : (
                <span>!</span>
              )}
            </div>

            <div className="qr-result-content">
              <strong>
                {result.success
                  ? result.action === "checkin"
                    ? "Giriş qeydə alındı"
                    : "Çıxış qeydə alındı"
                  : "Qeydiyyat alınmadı"}
              </strong>

              <p>{result.message}</p>

              {result.success && (
                <small>
                  {result.action === "checkin"
                    ? `Giriş vaxtı: ${result.session.checkInDisplay}`
                    : `Çıxış vaxtı: ${result.session.checkOutDisplay}`}
                </small>
              )}
            </div>
          </div>
        )}

        <div className="qr-attendance-info">
          <div>
            <LogIn size={17} />
            <span>İlk skan giriş vaxtını qeyd edir.</span>
          </div>

          <div>
            <LogOut size={17} />
            <span>İkinci skan çıxış vaxtını qeyd edir.</span>
          </div>
        </div>

        <div className="qr-attendance-footer">
          <span>EcoHub Volunteer Management</span>
        </div>
      </div>
    </main>
  );
}

export default QrAttendance;
