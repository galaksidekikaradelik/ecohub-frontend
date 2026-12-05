
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Leaf, LockKeyhole, Mail } from "lucide-react";
import { adminLogin } from "../services/authService";
import "../style/admin/admin.css";

function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo =
    location.state?.from?.pathname || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Zəhmət olmasa bütün xanaları doldurun.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await adminLogin({
        username: email.trim(),
        password,
      });

      // Köhnə saxta login məlumatını sil
      sessionStorage.removeItem("ecohub-admin");

      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(
        err.message ||
          "Email və ya şifrə yanlışdır. Yenidən cəhd edin."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-decoration admin-login-decoration-one" />
      <div className="admin-login-decoration admin-login-decoration-two" />

      <form className="admin-login-card" onSubmit={handleSubmit}>
        <div className="admin-login-logo">
          <Leaf size={32} />
        </div>

        <span className="admin-login-brand">ECOHUB</span>
        <h1>Admin Panel</h1>
        <p>İdarəetmə panelinə xoş gəlmisiniz.</p>

        <div className="admin-login-field">
          <label>E-poçt ünvanı</label>

          <div className="admin-login-input-wrap">
            <Mail size={18} />

            <input
              type="text"
              placeholder="admin@ecohub.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              disabled={loading}
            />
          </div>
        </div>

        <div className="admin-login-field">
          <label>Şifrə</label>

          <div className="admin-login-input-wrap">
            <LockKeyhole size={18} />

            <input
              type="password"
              placeholder="Şifrənizi daxil edin"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              disabled={loading}
            />
          </div>
        </div>

        {error && (
          <div className="admin-login-error">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="admin-login-submit"
          disabled={loading}
        >
          {loading ? "Daxil olunur..." : "Daxil ol"}
        </button>

        <span className="admin-login-footer">
          EcoHub · İdarəetmə sistemi
        </span>
      </form>
    </main>
  );
}

export default AdminLogin;
