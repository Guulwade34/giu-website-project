import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Clock,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function HomeProgramsSlider() {
  const [programs, setPrograms] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch(`${API}/programs/list.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const activePrograms = (data.data || []).filter(
            (item) => String(item.status).toLowerCase() === "active"
          );

          setPrograms(activePrograms);
        }
      })
      .catch((err) => console.log("PROGRAMS LOAD ERROR:", err));
  }, []);

  if (!programs.length) return null;

  const next = () => {
    setCurrent((prev) => (prev + 1) % programs.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? programs.length - 1 : prev - 1));
  };

  const visiblePrograms = [
    programs[current],
    programs[(current + 1) % programs.length],
    programs[(current + 2) % programs.length],
  ].filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-slate-50 px-5 py-24 dark:bg-slate-950">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-black uppercase tracking-[0.3em] text-[#0CACEF]">
              Academic Programs
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white md:text-5xl">
              Explore Our Degree Programs
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Discover practical, career-focused academic programs designed to
              prepare students for professional success.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={prev}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#065F46] shadow-xl transition hover:scale-105 dark:bg-slate-900 dark:text-white"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={next}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] text-white shadow-xl transition hover:scale-105"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {visiblePrograms.map((program, index) => (
            <motion.div
              key={`${program.id}-${current}`}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition-all duration-300 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                {program.image ? (
                  <img
                    src={`${API}/uploads/programs/${program.image}`}
                    alt={program.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                    <GraduationCap size={64} />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-black text-white backdrop-blur-xl">
                    <BookOpen size={15} />
                    {program.faculty || "Academic Program"}
                  </span>
                </div>
              </div>

              <div className="p-7">
                <h3 className="line-clamp-2 text-2xl font-black text-slate-900 dark:text-white">
                  {program.title}
                </h3>

                <p className="mt-4 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                  {program.description}
                </p>

                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-slate-50 p-4 font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  <Clock size={18} className="text-[#0EA5E9]" />
                  Duration: {program.duration || "4 Years"}
                </div>

                <Link
                  to={`/program/${program.slug || program.id}`}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-6 py-4 font-black text-white shadow-xl transition hover:scale-105"
                >
                  View Program
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {programs.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 rounded-full transition-all ${
                current === index
                  ? "w-10 bg-[#0EA5E9]"
                  : "w-3 bg-slate-300 dark:bg-slate-700"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}