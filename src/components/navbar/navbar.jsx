import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiSun, FiMoon } from "react-icons/fi";

const NAV_ITEMS = [
  { label: "Home",     to: "/",          type: "link"   },
  { label: "About",    hash: "#about",   type: "anchor" },
  { label: "Skills",   hash: "#experience", type: "anchor" },
  { label: "Projects", to: "/projects",  type: "link"   },
  { label: "Newsletter", to: "/newsletter", type: "link" },
  { label: "Contact",  hash: "#contact", type: "anchor" },
];

const HOME_SECTIONS = ["home", "about", "experience", "projects", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark]   = useState(() => localStorage.getItem("theme") === "dark");
  const [activeSection, setActiveSection] = useState("home");
  const location  = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return undefined;

    const updateActiveSection = () => {
      const threshold = Math.max(100, window.innerHeight * 0.3);
      let current = "home";
      HOME_SECTIONS.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) current = id;
      });
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [location.pathname]);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const closeMenu = () => setIsOpen(false);

  const isActivePage = (item) =>
    item.type === "anchor"
      ? location.pathname === "/" && item.hash === `#${activeSection}`
      : (
        (item.to === "/" ? location.pathname === "/" && activeSection === "home" : location.pathname === item.to) ||
        (item.to === "/newsletter" && location.pathname.startsWith("/newsletter/"))
      );

  const renderNavItem = (item, mobile = false) => {
    const active = isActivePage(item);

    const desktopCls = `relative px-2 lg:px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
      active
        ? "bg-gradient-to-r from-blue-500/15 to-sky-500/15 text-blue-600 dark:text-blue-400 font-semibold"
        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
    }`;

    const mobileCls = `flex items-center gap-2 px-4 py-3 font-medium transition-all duration-200 rounded-xl ${
      active
        ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10"
        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70"
    }`;

    const cls = mobile ? mobileCls : desktopCls;

    return (
      <Link key={item.label} to={item.type === "anchor" ? `/${item.hash}` : item.to} onClick={closeMenu} className={cls} aria-current={active ? (item.type === "anchor" ? "location" : "page") : undefined}>
        {active && !mobile && (
          <span className="absolute inset-0 rounded-full ring-1 ring-blue-500/20" />
        )}
        {item.label}
      </Link>
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" onClick={closeMenu}>
          <p className="text-lg font-bold bg-gradient-to-r from-blue-700 to-sky-600 dark:from-blue-300 dark:to-sky-400 bg-clip-text text-transparent leading-tight">
            Amadou Diop
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Junior Developer</p>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/60 backdrop-blur-sm rounded-full px-2 py-1.5 border border-slate-200 dark:border-slate-800/60">
          {NAV_ITEMS.map((item) => renderNavItem(item))}
        </div>

        {/* Dark mode + Mobile toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700/70 transition-all duration-300"
          >
            {isDark ? <FiSun className="text-base" /> : <FiMoon className="text-base" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            className="md:hidden flex flex-col gap-1.5 p-2 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-all duration-300"
          >
            <span className={`block w-6 h-0.5 bg-gradient-to-r from-blue-600 to-sky-500 transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gradient-to-r from-blue-600 to-sky-500 transition-all duration-300 ${isOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gradient-to-r from-blue-600 to-sky-500 transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800/50 px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => renderNavItem(item, true))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
