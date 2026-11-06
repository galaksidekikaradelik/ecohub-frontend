
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf, LockKeyhole, Mail } from "lucide-react";
import "../style/admin/admin.css";

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Zəhmət olmasa bütün xanaları doldurun.");
      return;
    }

    sessionStorage.setItem("ecohub-admin", "true");
    navigate("/admin");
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
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            />
          </div>
        </div>

        {error && <div className="admin-login-error">{error}</div>}

        <button type="submit" className="admin-login-submit">
          Daxil ol
        </button>

        <span className="admin-login-footer">
          EcoHub · İdarəetmə sistemi
        </span>
      </form>
    </main>
  );
}

export default AdminLogin;
