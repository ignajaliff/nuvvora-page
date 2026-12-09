"use client";

import { MotionConfig } from "framer-motion";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Casos } from "./sections/Casos";
import { Problema } from "./sections/Problema";
import { QuienesSomos } from "./sections/QuienesSomos";
import { ComoFunciona } from "./sections/ComoFunciona";
import { Incluye } from "./sections/Incluye";
import { Precios } from "./sections/Precios";
import { Comparacion } from "./sections/Comparacion";
import { CuandoNo } from "./sections/CuandoNo";
import { Preguntas } from "./sections/Preguntas";
import { Cierre } from "./sections/Cierre";
import { Footer } from "./sections/Footer";

const LandingPage = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Problema />
        <Casos />
        <QuienesSomos />
        <Incluye />
        <Comparacion />
        <ComoFunciona />
        <Precios />
        <CuandoNo />
        <Preguntas />
        <Cierre />
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default LandingPage;
