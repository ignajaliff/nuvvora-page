"use client";

import { Hero } from "./sections/Hero";
import { ParaQuienEs } from "./sections/ParaQuienEs";
import { QueProblemaEliminamos } from "./sections/QueProblemaEliminamos";
import { Feature } from "./sections/Feature";
import { Projects } from "./sections/Projects";
import { ValidacionSistema } from "./sections/ValidacionSistema";
import { WorkModel } from "./sections/WorkModel";
import { Footer } from "./sections/Footer";

const LandingPage = () => {
  return (
    <main className="relative min-h-screen bg-[#F5F5F7]">
      <Hero />
      <ParaQuienEs />
      <QueProblemaEliminamos />
      <Feature />
      <Projects />
      <ValidacionSistema />
      <WorkModel />
      <Footer />
    </main>
  );
};

export default LandingPage;