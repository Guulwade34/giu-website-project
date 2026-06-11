import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";
import TopBar from "./components/TopBar";
import AnnouncementBar from "./components/AnnouncementBar";

import MaintenancePage from "./pages/MaintenancePage";

import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import ProgramDetails from "./pages/ProgramDetails";
import Staff from "./pages/Staff";
import StaffProfile from "./pages/StaffProfile";
import Admissions from "./pages/Admissions";
import Research from "./pages/Research";
import ResearchDetails from "./pages/ResearchDetails";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Contact from "./pages/Contact";
import FacultyDetail from "./pages/FacultyDetail";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Gallery from "./pages/Gallery";
import AlumniPage from "./pages/Alumni";
import StudentLife from "./pages/StudentLife";
import StudentLifeDetails from "./pages/StudentLifeDetails";

import AdminLogin from "./admin/pages/Login";
import AdminDashboard from "./admin/pages/Dashboard";
import Applicants from "./admin/pages/Applicants";
import Programs from "./admin/pages/Programs";
import Students from "./admin/pages/Students";
import AdminStaff from "./admin/pages/Staff";
import AdminNews from "./admin/pages/News";
import Messages from "./admin/pages/Messages";
import AdminEvents from "./admin/pages/Events";
import EventRegistrations from "./admin/pages/EventRegistrations";
import AdminGallery from "./admin/pages/Gallery";
import Alumni from "./admin/pages/Alumni";
import Settings from "./admin/pages/Settings";
import HomeSettings from "./admin/pages/HomeSettings";
import HomeSliders from "./admin/pages/HomeSliders";
import AdminTestimonials from "./admin/pages/Testimonials";
import Faculties from "./admin/pages/Faculties";
import AdminResearch from "./admin/pages/Research";
import AdminStudentLife from "./admin/pages/StudentLife";
import Careers from "./pages/Careers";
import AdminCareers from "./admin/pages/Careers";
import CareerDetails from "./pages/CareerDetails";
import CareerApplications from "./admin/pages/CareerApplications";
import QualityAssurance from "./pages/QualityAssurance";
import AdminQualityAssurance from "./admin/pages/QualityAssurance";

const SETTINGS_URL = "https://giuwebsite.infinityfreeapp.com/giu-api/settings/get.php";

export default function App() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  const [settings, setSettings] = useState(null);

  const getSystemTheme = () => {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const [dark, setDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme === "dark";
    return getSystemTheme() === "dark";
  });

  const applyTheme = (themeValue) => {
    let finalTheme = themeValue;

    if (themeValue === "system") {
      finalTheme = getSystemTheme();
    }

    const isDark =
      finalTheme === "dark" ||
      finalTheme === true ||
      finalTheme === 1 ||
      finalTheme === "1";

    setDark(isDark);

    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const applyBrandColors = (data) => {
    document.documentElement.style.setProperty(
      "--primary-color",
      data?.primary_color || "#065F46"
    );

    document.documentElement.style.setProperty(
      "--secondary-color",
      data?.secondary_color || "#0CACEF"
    );
  };

  const loadSettings = async () => {
    try {
      const res = await fetch(SETTINGS_URL);
      const text = await res.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        console.error("SETTINGS PHP RAW ERROR:", text);
        throw new Error(
          "settings/get.php is returning PHP/HTML error instead of JSON"
        );
      }

      if (!data.success || !data.data) {
        console.warn("SETTINGS RESPONSE:", data);
        return;
      }

      const loadedSettings = data.data;

      setSettings(loadedSettings);
      applyBrandColors(loadedSettings);

      const themeFromSettings =
        loadedSettings.theme_mode ||
        loadedSettings.theme ||
        loadedSettings.site_theme ||
        loadedSettings.appearance ||
        loadedSettings.color_mode ||
        loadedSettings.dark_mode;

      if (themeFromSettings !== undefined && themeFromSettings !== null) {
        applyTheme(themeFromSettings);
      }
    } catch (err) {
      console.log("SETTINGS LOAD ERROR:", err);
    }
  };

  useEffect(() => {
    applyTheme(dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    loadSettings();

    const handleStorageTheme = () => {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) applyTheme(savedTheme);
    };

    const handleCustomThemeChange = (event) => {
      if (event.detail?.theme) {
        applyTheme(event.detail.theme);
      }

      if (event.detail?.settings) {
        setSettings(event.detail.settings);
        applyBrandColors(event.detail.settings);
      }
    };

    const handleSettingsReload = () => {
      loadSettings();
    };

    window.addEventListener("storage", handleStorageTheme);
    window.addEventListener("giu-theme-change", handleCustomThemeChange);
    window.addEventListener("giu-settings-reload", handleSettingsReload);

    return () => {
      window.removeEventListener("storage", handleStorageTheme);
      window.removeEventListener("giu-theme-change", handleCustomThemeChange);
      window.removeEventListener("giu-settings-reload", handleSettingsReload);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemThemeChange = () => {
      const savedTheme = localStorage.getItem("theme_mode");

      if (savedTheme === "system") {
        applyTheme("system");
      }
    };

    media.addEventListener("change", handleSystemThemeChange);

    return () => {
      media.removeEventListener("change", handleSystemThemeChange);
    };
  }, []);

  if (settings && Number(settings.maintenance_mode) === 1 && !isAdminPage) {
    return <MaintenancePage settings={settings} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#020617] dark:text-white">
      <ScrollToTop />

      {!isAdminPage && (
        <>
          <AnnouncementBar settings={settings} />
          <TopBar settings={settings} />
          <Navbar dark={dark} setDark={setDark} settings={settings} />
        </>
      )}

      <main className="bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#020617] dark:text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home settings={settings} />} />
              <Route path="/about" element={<About settings={settings} />} />
              <Route
                path="/academics"
                element={<Academics settings={settings} />}
              />
              <Route
                path="/program/:id"
                element={<ProgramDetails settings={settings} />}
              />
              <Route
                path="/faculty/:slug"
                element={<FacultyDetail settings={settings} />}
              />
              <Route path="/staff" element={<Staff settings={settings} />} />
              <Route
                path="/staff/:id"
                element={<StaffProfile settings={settings} />}
              />
              <Route
                path="/admissions"
                element={<Admissions settings={settings} />}
              />
              <Route
                path="/research"
                element={<Research settings={settings} />}
              />
              <Route path="/research/:id" element={<ResearchDetails />} />
              <Route path="/news" element={<News settings={settings} />} />
              <Route
                path="/news/:id"
                element={<NewsDetail settings={settings} />}
              />
              <Route
                path="/contact"
                element={<Contact settings={settings} />}
              />
              <Route path="/events" element={<Events settings={settings} />} />
              <Route
                path="/events/:id"
                element={<EventDetails settings={settings} />}
              />
              <Route
                path="/gallery"
                element={<Gallery settings={settings} />}
              />
              <Route
                path="/alumni"
                element={<AlumniPage settings={settings} />}
              />
              <Route
                path="/student-life"
                element={<StudentLife settings={settings} />}
              />
              <Route
                path="/student-life/:id"
                element={<StudentLifeDetails />}
              />

              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/applicants" element={<Applicants />} />
              <Route path="/admin/programs" element={<Programs />} />
              <Route path="/admin/students" element={<Students />} />
              <Route path="/admin/staff" element={<AdminStaff />} />
              <Route path="/admin/news" element={<AdminNews />} />
              <Route path="/admin/messages" element={<Messages />} />
              <Route path="/admin/events" element={<AdminEvents />} />
              <Route
                path="/admin/event-registrations"
                element={<EventRegistrations />}
              />
              <Route path="/admin/gallery" element={<AdminGallery />} />
              <Route path="/admin/alumni" element={<Alumni />} />
              <Route path="/admin/settings" element={<Settings />} />
              <Route path="/admin/home-settings" element={<HomeSettings />} />
              <Route path="/admin/home-sliders" element={<HomeSliders />} />
              <Route
                path="/admin/testimonials"
                element={<AdminTestimonials />}
              />
              <Route path="/admin/faculties" element={<Faculties />} />
              <Route path="/admin/research" element={<AdminResearch />} />
              <Route
                path="/admin/student-life"
                element={<AdminStudentLife />}
                
              />
              <Route path="/careers" element={<Careers settings={settings} />} />
              <Route path="/admin/careers" element={<AdminCareers />} />
              <Route path="/careers/:id" element={<CareerDetails />} />
              <Route path="/admin/career-applications" element={<CareerApplications />} />
              <Route path="/quality-assurance" element={<QualityAssurance settings={settings} />}/>

              <Route path="/admin/quality-assurance" element={<AdminQualityAssurance />}/>
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {!isAdminPage && <Footer settings={settings} />}
      {!isAdminPage && <WhatsAppButton settings={settings} />}
      {!isAdminPage && <BackToTop />}
    </div>
  );
}