import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroCanvas from "./Herocanvas";
import useImageSequence from "../hooks/useImageSequence";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 150;

const getFramePath = (index) =>
  `/webp-frames/frame_${String(index + 1).padStart(4, "0")}.webp`;

export default function Home() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const { loaded, progress } = useImageSequence({
    canvasRef,
    containerRef,
    frameCount: FRAME_COUNT,
    getFramePath,
  });

  useGSAP(
    () => {
      if (!loaded) return;

      //----------------------------------
      // HERO TEXT
      //----------------------------------

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });

      tl.to(".logo-text", {
        opacity: 0,
        y: -30,
        duration: 1,
      });

      tl.to(
        ".explore-text",
        {
          opacity: 0,
          y: -60,
          scale: 0.9,
          duration: 1,
        },
        0
      );

      tl.to(
        ".hero-paragraph",
        {
          opacity: 0,
          y: -40,
          duration: 1,
        },
        0
      );
    },
    {
      scope: containerRef,
      dependencies: [loaded],
    }
  );

  return (
    <main
      ref={containerRef}
      className="relative h-[400vh] bg-black text-white max-w-7xl mx-auto"
    >
      <section className="sticky top-0 h-screen overflow-hidden">
        {/* LOGO */}
        <div className="absolute left-0 top-0 z-50 p-8">
          <Link
            to="/"
            className="logo-text text-2xl font-black uppercase tracking-tight"
          >
            Tripler.ai
          </Link>
        </div>

        
        <div className="absolute right-0 top-0 z-50 p-8">
          <Link
            to="/planner"
            className="bg-white text-black  px-3 md:px-6 py-1 md:py-2.5 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-orange-300 transition-colors"
          >
            Start Planning
          </Link>
        </div>

       
        <HeroCanvas
          ref={canvasRef}
          loaded={loaded}
          progress={progress}
        />

       
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center">
          <h1 className="explore-text text-5xl font-black uppercase leading-none md:text-[6.5rem] tracking-tight">
            Plan &bull; With &bull; AI
          </h1>

          <p className="hero-paragraph mt-8 max-w-xl text-lg leading-8 text-white/80 md:text-xl">
            Tripler makes your journey more exciting by giving you the best destinations, deep insights, and the perfect time to visit — all curated in a friendly, human-like way.
          </p>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-linear-to-t from-white to-transparent z-20 pointer-events-none" />
      </section>
    </main>
  );
}