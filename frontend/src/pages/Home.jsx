import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Users,
  BookOpen,
  Building2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Laptop,
  Globe2,
} from "lucide-react";

import logo from "../assets/giu-logo.png";
import AnimatedCounter from "../components/AnimatedCounter";
import Testimonials from "../components/Testimonials";
import HeroSlider from "../components/HeroSlider";
import StatsSection from "../components/StatsSection";
import HomeNewsSlider from "../components/HomeNewsSlider";
import HomeLatestNews from "../components/HomeLatestNews";
import HomeUpcomingEvents from "../components/HomeUpcomingEvents";
import { useLanguage } from "../context/LanguageContext";
import HomeProgramsSlider from "../components/HomeProgramsSlider";
import HomeGalleryPreview from "../components/HomeGalleryPreview";
import HomeFacultiesDynamic from "../components/HomeFacultiesDynamic";
import HomeVideoIntro from "../components/HomeVideoIntro";
import HomeStaffShowcase from "../components/HomeStaffShowcase";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function Home() {
  const { t } = useLanguage();
  const [home, setHome] = useState(null);

  useEffect(() => {
    fetch(`${API}/home-settings/get.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) setHome(data.data);
      })
      .catch((err) => console.log("HOME SETTINGS ERROR:", err));
  }, []);

  const stats = [
    { label: "Students", value: Number(home?.students_count || 2500) },
    { label: "Programs", value: Number(home?.programs_count || 35) },
    { label: "Lecturers", value: Number(home?.lecturers_count || 120) },
    { label: "Faculties", value: Number(home?.faculties_count || 8) },
  ];

  const faculties = [
    {
      title: home?.faculty_1_title || "Computer Science",
      desc: home?.faculty_1_desc || "Software, AI, Data Science & IT",
      icon: BookOpen,
    },
    {
      title: home?.faculty_2_title || "Business & Economics",
      desc: home?.faculty_2_desc || "Finance, Accounting & Management",
      icon: Building2,
    },
    {
      title: home?.faculty_3_title || "Health Sciences",
      desc: home?.faculty_3_desc || "Medical & Community Health",
      icon: Users,
    },
  ];

  const whyChoose = [
    {
      title: "Quality Education",
      desc: "Modern academic programs designed for real career growth.",
      icon: GraduationCap,
    },
    {
      title: "Digital Learning",
      desc: "Technology-supported learning for today’s modern students.",
      icon: Laptop,
    },
    {
      title: "Student Success",
      desc: "A supportive environment focused on student achievement.",
      icon: ShieldCheck,
    },
    {
      title: "Community Impact",
      desc: "Education connected to regional development and leadership.",
      icon: Globe2,
    },
  ];

  return (
    <div className="bg-white text-slate-900 transition-colors duration-300 dark:bg-[#020617] dark:text-white">
      {/* MAIN HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#022c43] to-[#0EA5E9] px-5 py-24 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 right-20 h-96 w-96 rounded-full bg-sky-300 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 lg:grid-cols-2 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur">
              {home?.hero_badge || "Welcome to Gedo International University"}
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              {home?.hero_title || "Build Your Future With Quality Education"}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-50">
              {home?.hero_text ||
                "GIU provides modern education, practical skills, and academic excellence to prepare students for leadership and global success."}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to={home?.hero_primary_link || "/admissions"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-xl transition duration-300 hover:scale-105"
              >
                {home?.hero_primary_button || "Apply Now"}
                <ArrowRight size={18} />
              </Link>

              <Link
                to={home?.hero_secondary_link || "/academics"}
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-4 font-black text-white transition duration-300 hover:bg-white/10"
              >
                {home?.hero_secondary_button || "Explore Programs"}
              </Link>
            </div>

     
 </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl"
          >
            <div className="rounded-[1.8rem] bg-white p-6 text-slate-900 shadow-xl transition-colors duration-300 dark:bg-slate-900 dark:text-white">
              <img
                src={logo}
                alt="GIU Logo"
                className="mx-auto mb-6 h-28 w-28 object-contain drop-shadow-xl"
              />

              <div className="flex items-center justify-center gap-3">
                <GraduationCap className="text-emerald-600 dark:text-emerald-400" size={32} />
                <h3 className="text-2xl font-black text-[#065F46] dark:text-emerald-300">
                  Admissions Open
                </h3>
              </div>

              <p className="mt-3 text-center font-semibold text-slate-500 dark:text-slate-300">
                Apply online for the new academic year.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <AnimatedCounter key={s.label} value={s.value} label={s.label} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <HeroSlider />

      <div className="bg-slate-50 transition-colors duration-300 dark:bg-slate-950">
        <StatsSection />
      </div>

      <section className="relative overflow-hidden bg-white px-5 py-24 dark:bg-[#020617]">
        <div className="relative mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-[0.3em] text-[#0CACEF]">
              Why Choose GIU
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white md:text-5xl">
              Built For Academic Excellence
            </h2>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {whyChoose.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl dark:border-white/10 dark:bg-slate-900"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white shadow-xl">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-7 text-xl font-black text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      
      <HomeProgramsSlider />
<HomeGalleryPreview />
<HomeFacultiesDynamic />
<HomeVideoIntro />
<HomeStaffShowcase />
      
      <div className="bg-slate-50 transition-colors duration-300 dark:bg-slate-950">
        <Testimonials />
      </div>

      <div className="bg-white transition-colors duration-300 dark:bg-[#020617]">
        <HomeNewsSlider />
      </div>

      <HomeLatestNews />

      <HomeUpcomingEvents />

      <section className="relative overflow-hidden bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-5 py-24 text-center text-white">
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="font-black uppercase tracking-[0.3em] text-cyan-100">
            Admissions Open
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            {home?.cta_title || t.homeTitle}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            {home?.cta_text ||
              "Start your academic journey with Gedo International University and build your future today."}
          </p>

          <Link
            to={home?.cta_link || "/admissions"}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-[#065F46] shadow-2xl transition duration-300 hover:scale-105"
          >
            {home?.cta_button || t.applyNow}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}