import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Laptop,
  Building2,
  HeartPulse,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

const icons = {
  Laptop,
  Building2,
  HeartPulse,
  GraduationCap,
};

export default function HomeFacultiesDynamic() {
  const [faculties, setFaculties] = useState([]);

  useEffect(() => {
    fetch(`${API}/faculties/list.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setFaculties(data.data || []);
        }
      })
      .catch((err) => console.log("FACULTIES ERROR:", err));
  }, []);

  if (!faculties.length) return null;

  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 dark:bg-[#020617]">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-black uppercase tracking-[0.3em] text-[#0CACEF]">
            Faculties
          </p>

          <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white md:text-5xl">
            Explore Our Faculties
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            GIU faculties provide modern education, practical skills and
            professional development for future leaders.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {faculties.map((faculty, index) => {
            const Icon =
              icons[faculty.icon] || GraduationCap;

            return (
              <motion.div
                key={faculty.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl transition-all duration-300 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white shadow-xl">
                  <Icon size={30} />
                </div>

                <h3 className="mt-7 text-2xl font-black text-slate-900 dark:text-white">
                  {faculty.name}
                </h3>

                <p className="mt-4 line-clamp-4 leading-8 text-slate-600 dark:text-slate-300">
                  {faculty.description}
                </p>

                <Link
                  to={`/faculties/${faculty.slug}`}
                  className="mt-7 inline-flex items-center gap-2 font-black text-[#0EA5E9]"
                >
                  Explore Faculty
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}