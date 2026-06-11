import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  UserRound,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function HomeStaffShowcase() {
  const [staff, setStaff] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch(`${API}/staff/list.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const activeStaff = (data.data || []).filter(
            (item) => String(item.status).toLowerCase() === "active"
          );

          setStaff(activeStaff);
        }
      })
      .catch((err) => console.log("STAFF LOAD ERROR:", err));
  }, []);

  if (!staff.length) return null;

  const next = () => {
    setCurrent((prev) => (prev + 1) % staff.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? staff.length - 1 : prev - 1));
  };

  const visibleStaff = [
    staff[current],
    staff[(current + 1) % staff.length],
    staff[(current + 2) % staff.length],
  ].filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 dark:bg-[#020617]">
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-emerald-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-black uppercase tracking-[0.3em] text-[#0CACEF]">
              Academic Staff
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white md:text-5xl">
              Meet Our Lecturers
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              GIU academic staff bring teaching experience, professional
              knowledge, research background and student-centered support.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={prev}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-[#065F46] shadow-xl transition hover:scale-105 dark:bg-slate-900 dark:text-white"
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
          {visibleStaff.map((person, index) => (
            <motion.div
              key={`${person.id}-${current}`}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition-all duration-300 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900"
            >
              <div className="relative h-72 overflow-hidden bg-slate-100 dark:bg-slate-800">
                {person.image ? (
                  <img
                    src={`${API}/uploads/staff/${person.image}`}
                    alt={person.full_name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                    <UserRound size={84} />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-black text-white backdrop-blur-xl">
                    <GraduationCap size={15} />
                    {person.department || "Academic Staff"}
                  </span>
                </div>
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                  {person.full_name}
                </h3>

                <p className="mt-2 font-bold text-[#0CACEF]">
                  {person.position}
                </p>

                <p className="mt-4 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                  {person.bio || person.qualification}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {person.email && (
                    <a
                      href={`mailto:${person.email}`}
                      className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3 font-black text-slate-700 transition hover:bg-[#0CACEF] hover:text-white dark:bg-white/10 dark:text-white"
                    >
                      <Mail size={17} />
                      Email
                    </a>
                  )}

                  <Link
                    to={`/staff/${person.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-5 py-3 font-black text-white shadow-xl transition hover:scale-105"
                  >
                    View Profile
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {staff.map((_, index) => (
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