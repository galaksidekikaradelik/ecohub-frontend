
import React from "react";
import Navbar from "./Navbar";
import "../style/components/hero.css";

const Hero = () => {
  return (
    <section className="hero">

      <Navbar />

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <h1>
          Daha yaxşı
          <br />
          ətraf mühit,
          <br />
          daha yaxşı gələcək.
        </h1>

        <div className="hero-line"></div>

        <p>
          Dayanıqlı inkişaf naminə bu gün birlikdə hərəkət edirik.
        </p>

        <a href="#activities" className="hero-button">
          Fəaliyyətimizlə tanış olun
          <span>→</span>
        </a>

      </div>

    </section>
  );
};

export default Hero;
