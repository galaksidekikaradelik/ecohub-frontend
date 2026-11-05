
import React from "react";

import Hero from "../components/home/HomeHero";
import About from "../components/home/HomeAbout";
import Projects from "../components/home/HomeProjects";
import HomeNews from "../components/home/HomeNews";
import HomePartners from "../components/home/HomePartners";

function Home() {
  return (
    <>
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
