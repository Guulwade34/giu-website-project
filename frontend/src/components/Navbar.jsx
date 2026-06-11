import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  Moon,
  Languages,
  Check,
  ChevronDown,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import defaultLogo from "../assets/giu-logo.png";
import { useLanguage } from "../context/LanguageContext";

const links = [
  { key: "navHome", path: "/" },
  { key: "navAbout", path: "/about" },
  { key: "navAcademics", path: "/academics" },
  { key: "navAdmissions", path: "/admissions" },
  { key: "navResearch", path: "/research" },
  { key: "navNews", path: "/news" },
  { key: "navStaff", path: "/staff" },
  { key: "navContact", path: "/contact" },
];

const languages = [
  { code: "EN", name: "English", flag: "🇺🇸" },
  { code: "SO", name: "Somali", flag: "🇸🇴" },
  { code: "AR", name: "Arabic", flag: "🇸🇦" },
];

export default function Navbar({ dark, setDark, settings }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [newsOpen, setNewsOpen] = useState(false);

  const newsRef = useRef(null);
  const langRef = useRef(null);

  const { language, setLanguage, t } = useLanguage();

  const logo =
    settings?.logo
      ? `https://giuwebsite.infinityfreeapp.com/giu-api/uploads/settings/${settings.logo}`
      : defaultLogo;

  const siteName =
    settings?.site_name ||
    settings?.website_name ||
    "Gedo International University";

  const tagline =
    settings?.tagline ||
    settings?.hero_description ||
    "Empowering Future Leaders";

  const applyLink = settings?.apply_link || "/admissions";

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeMenus = () => {
    setOpen(false);
    setNewsOpen(false);
    setLangOpen(false);
    scrollTop();
  };

  const toggleTheme = () => {
    const next = !dark;

    setDark(next);

    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    window.dispatchEvent(
      new CustomEvent("giu-theme-change", {
        detail: {
          theme: next ? "dark" : "light",
        },
      })
    );
  };

  const changeLanguage = (code) => {
    setLanguage(code);
    setLangOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (newsRef.current && !newsRef.current.contains(e.target)) {
        setNewsOpen(false);
      }

      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`sticky left-0 top-0 z-[9999] w-full overflow-visible border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-white/80 shadow-2xl backdrop-blur-2xl dark:bg-[#020617]/80"
          : "border-slate-200/70 bg-white/70 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#020617]/70"
      }`}
    >
      <div className="relative z-[9999] mx-auto flex h-24 max-w-7xl items-center justify-between overflow-visible px-5 lg:px-8">
        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex items-center gap-3"
        >
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-slate-900">
            <img
              src={logo}
              alt={siteName}
              className="h-14 w-14 object-contain drop-shadow-md"
            />
          </div>

          <div className="hidden sm:block">
            <h1 className="max-w-[240px] truncate text-lg font-black text-[#065F46] dark:text-white">
              {siteName}
            </h1>

            <p className="max-w-[240px] truncate text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              {tagline}
            </p>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-7 overflow-visible lg:flex">
          {links.map((link) => {
            if (link.key === "navNews") {
              return (
                <div
                  key={link.key}
                  ref={newsRef}
                  className="relative overflow-visible"
                >
                  <button
                    type="button"
                    onClick={() => setNewsOpen((prev) => !prev)}
                    className={`flex items-center gap-2 text-sm font-bold transition ${
                      newsOpen
                        ? "text-[#0EA5E9] dark:text-emerald-300"
                        : "text-slate-700 hover:text-[#065F46] dark:text-slate-200 dark:hover:text-emerald-300"
                    }`}
                  >
                    {t[link.key]}

                    <ChevronDown
                      size={16}
                      className={`transition duration-300 ${
                        newsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {newsOpen && (
                    <div className="absolute left-0 top-full z-[99999] mt-5 w-72 rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/10 dark:bg-[#0F172A]">
                      <DropdownItem
                        to="/news"
                        title="Latest News"
                        desc="University updates and announcements."
                        icon="📰"
                        closeMenus={closeMenus}
                      />

                      <DropdownItem
                        to="/events"
                        title="Events"
                        desc="Workshops, conferences and activities."
                        icon="🎉"
                        closeMenus={closeMenus}
                      />

                      <DropdownItem
                        to="/gallery"
                        title="Gallery"
                        desc="Campus photos and university media."
                        icon="🖼️"
                        closeMenus={closeMenus}
                      />
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={link.key}
                to={link.path}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `group relative text-sm font-bold transition ${
                    isActive
                      ? "text-[#0EA5E9] dark:text-emerald-300"
                      : "text-slate-700 hover:text-[#065F46] dark:text-slate-200 dark:hover:text-emerald-300"
                  }`
                }
              >
                {t[link.key]}

                <span className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-[#0EA5E9] transition-all duration-300 group-hover:w-full" />
              </NavLink>
            );
          })}
        </nav>

        {/* RIGHT SIDE */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* THEME */}
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-sm transition hover:scale-105 dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* LANGUAGE */}
          <div ref={langRef} className="relative overflow-visible">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:scale-105 dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              <Languages size={20} />
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full z-[99999] mt-3 w-48 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0F172A]">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => changeLanguage(item.code)}
                    className="flex w-full items-center justify-between px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-white dark:hover:bg-white/10"
                  >
                    <span>
                      {item.flag} {item.name}
                    </span>

                    {language === item.code && <Check size={16} />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* APPLY BUTTON */}
          <Link
            to={applyLink}
            onClick={closeMenus}
            className="rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105"
          >
            {t.applyNow}
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-xl p-2 text-slate-800 lg:hidden dark:text-white"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="relative z-[99999] border-t border-slate-200 bg-white px-5 py-5 dark:border-white/10 dark:bg-[#020617] lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.key}
                to={link.path}
                onClick={closeMenus}
                className="font-bold text-slate-700 dark:text-slate-200"
              >
                {t[link.key]}
              </Link>
            ))}

            <div className="grid grid-cols-3 gap-3">
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => changeLanguage(item.code)}
                  className={`rounded-2xl border px-3 py-3 text-sm font-black transition ${
                    language === item.code
                      ? "border-[#0EA5E9] bg-[#0EA5E9] text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white"
                  }`}
                >
                  <span className="block text-lg">{item.flag}</span>
                  {item.code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-sm transition hover:scale-105 dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              to={applyLink}
              onClick={closeMenus}
              className="rounded-full bg-[#065F46] px-5 py-3 text-center font-bold text-white"
            >
              {t.applyNow}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function DropdownItem({ to, title, desc, icon, closeMenus }) {
  return (
    <Link
      to={to}
      onClick={closeMenus}
      className="flex items-start gap-4 rounded-2xl px-4 py-4 transition hover:bg-cyan-50 dark:hover:bg-white/10"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-300">
        {icon}
      </div>

      <div>
        <h3 className="font-black text-slate-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
          {desc}
        </p>
      </div>
    </Link>
  );
}