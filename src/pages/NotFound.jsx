
import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="not-found">
      <div className="not-found-content">
        <span>404</span>
        <h1>Səhifə tapılmadı</h1>
        <p>
          Axtardığınız səhifə mövcud deyil və ya ünvanı dəyişdirilib.
        </p>
        <Link to="/">Ana səhifəyə qayıt</Link>
      </div>
    </main>
  );
};

export default NotFound;
