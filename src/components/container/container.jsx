import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import profileImage from "../../Ressources/AMADOU.jpg";
import airFranceLogo from "../../Ressources/AirFrance.svg";

const Container = () => {
  return (
    <section id="home" className="px-4 pb-8 pt-2 sm:px-8">
      <div className="relative mx-auto flex min-h-[calc(100svh-16rem)] max-w-5xl items-end overflow-hidden rounded-3xl bg-slate-950 md:items-center">
        <img
          src={profileImage}
          alt="Portrait of Amadou Diop"
          className="absolute inset-0 h-full w-full object-cover object-[48%_center] md:object-left"
          fetchPriority="high"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent md:bg-gradient-to-r md:from-slate-950/95 md:via-slate-950/40 md:to-transparent" aria-hidden="true" />

        <div className="relative z-10 flex w-full max-w-xl flex-col gap-6 px-6 pb-10 pt-56 sm:px-10 md:px-12 md:py-16 lg:px-16">
          <div className="space-y-4">
            <p className="text-lg text-sky-300 font-medium flex items-center gap-2 animate-fade-in">
              <span className="inline-block animate-wave">👋</span> Welcome to my portfolio
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-sky-200 sm:text-6xl lg:text-7xl">
              Amadou Diop
            </h1>
            <div className="flex items-center gap-3">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-sky-500 rounded-full" />
              <p className="text-2xl sm:text-3xl font-semibold bg-gradient-to-r from-blue-300 to-sky-400 bg-clip-text text-transparent">
                Junior Developer
              </p>
            </div>
          </div>

          <p className="text-lg text-slate-200 leading-relaxed max-w-lg">
            Apprentice Software Developer{" "}
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              at{" "}
              <span className="inline-flex items-center rounded bg-white px-1 py-0.5">
                <img src={airFranceLogo} alt="Air France" className="h-3 w-auto" />
              </span>
            </span>
            , passionate about modern technologies
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/amadoudiop04"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub"
              className="group px-6 py-3.5 rounded-full bg-blue-600 text-white flex items-center gap-2 transition-all duration-300 hover:bg-blue-700 transform hover:scale-105"
            >
              <FaGithub className="text-lg" />
              <span className="font-semibold">GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/amadou-diop-3a5258316/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn"
              className="group px-6 py-3.5 rounded-full border border-white/40 bg-slate-950/40 text-white flex items-center gap-2 transition-all duration-300 hover:bg-slate-800/80 transform hover:scale-105"
            >
              <FaLinkedinIn className="text-lg" />
              <span className="font-semibold">LinkedIn</span>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-2 text-slate-300 text-sm mt-2">
            <div className="flex flex-col gap-1 items-center">
              <div className="w-px h-8 bg-gradient-to-b from-transparent to-slate-300" />
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce" />
            </div>
            <span>Scroll to discover</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Container;
