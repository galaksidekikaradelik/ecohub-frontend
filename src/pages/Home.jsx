
import React from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/HomeHero";
import About from "../components/HomeAbout";
import Projects from "../components/HomeProjects";
import HomeNews from "../components/HomeNews";
import HomePartners from "../components/HomePartners";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <HomeNews />
        <HomePartners />
      </main>
    </>
  );
}

export default Home;
