import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Filter,
  GraduationCap,
  Mail,
  Phone,
  Search,
  Sparkles,
  Star,
  UserRound,
} from "lucide-react";
import { motion } from "framer-motion";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

function staffImage(image) {
  return image ? `${API}/uploads/staff/${image}` : "";
}

export default function Staff() {
  const [staff, setStaff] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/staff/list.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStaff(
            (data.data || []).filter(
              (item) => String(item.status).toLowerCase() === "active"
            )
          );
        }
      })
      .catch((err) => console.log("STAFF LOAD ERROR:", err))
      .finally(() => setLoading(false));
  }, []);

  const departments = [
    "All",
    ...new Set(staff.map((item) => item.department).filter(Boolean)),
  ];

  const statuses = ["All", "active", "inactive"];

  const featuredLecturer = staff[0];

  const filteredStaff = useMemo(() => {
    return staff.filter((person) => {
      const matchesDepartment =
        department === "All" || person.department === department;

      const matchesStatus = status === "All" || person.status === status;

      const matchesSearch = `${person.full_name || ""} ${person.position || ""} ${
        person.department || ""
      } ${person.qualification || ""} ${person.bio || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesDepartment && matchesStatus && matchesSearch;
    });
  }, [staff, search, department, status]);

  return (
    <section className="min-h-screen overflow-hidden bg-slate-50 pb-24 pt-36 transition dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[3rem] bg-slate-950 text-white shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[#065F46]/80 via-slate-950 to-[#0EA5E9]/70" />
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-400/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-emerald-400/30 blur-3xl" />

          <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm font-black backdrop-blur">
                <Sparkles size={16} />
                GIU Academic Staff
              </span>

              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
                Meet the Experts Behind GIU’s Academic Excellence
              </h1>

              <p className="mt-5 max-w-2xl leading-8 text-white/85">
                Explore our academic leaders, lecturers, departments,
                qualifications, and professional profiles.
              </p>

              <div className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-3">
                <MiniStat value={`${staff.length}+`} label="Academic Staff" />
                <MiniStat value={`${departments.length - 1}+`} label="Departments" />
                <MiniStat value="GIU" label="Professional Team" />
              </div>
            </motion.div>

            {featuredLecturer && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-[2.5rem] border border-white/15 bg-white/10 p-4 backdrop-blur-xl"
              >
                <div className="relative overflow-hidden rounded-[2rem]">
                  {featuredLecturer.image ? (
                    <img
                      src={staffImage(featuredLecturer.image)}
                      alt={featuredLecturer.full_name}
                      className="h-[360px] w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-[360px] w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9]">
                      <UserRound size={100} />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full bg-emerald-300 px-4 py-2 text-xs font-black text-[#065F46]">
                    Featured Lecturer
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <h2 className="text-2xl font-black">
                      {featuredLecturer.full_name}
                    </h2>
                    <p className="mt-1 text-white/80">
                      {featuredLecturer.position}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        <div className="sticky top-28 z-30 mt-8 rounded-[2rem] border border-slate-200 bg-white/85 p-4 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/10">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto]">
            <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 dark:bg-slate-950/60">
              <Search className="text-slate-400" size={22} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search lecturer, department..."
                className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
            </div>

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 font-black text-slate-700 outline-none dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
            >
              {departments.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 font-black text-slate-700 outline-none dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
            >
              {statuses.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-bold text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-2">
            <Filter size={17} className="text-[#0EA5E9]" />
            Showing {filteredStaff.length} staff members
          </span>

          <span className="rounded-full bg-white px-4 py-2 shadow-sm dark:bg-white/10">
            Department: {department}
          </span>

          <span className="rounded-full bg-white px-4 py-2 shadow-sm dark:bg-white/10">
            Status: {status}
          </span>
        </div>

        {loading ? (
          <div className="mt-12 rounded-[2rem] bg-white p-10 text-center font-black text-slate-500 shadow-lg dark:bg-white/10">
            Loading staff...
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredStaff.map((person, index) => (
              <motion.article
                key={person.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-white/10"
              >
                <div className="relative h-80 overflow-hidden">
                  {person.image ? (
                    <img
                      src={staffImage(person.image)}
                      alt={person.full_name}
                      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                      <UserRound size={90} />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute left-5 top-5 flex gap-2">
                    <span className="rounded-full bg-white px-4 py-2 text-xs font-black text-[#065F46] shadow-lg">
                      {person.department || "GIU Staff"}
                    </span>
                  </div>

                  <span className="absolute right-5 top-5 rounded-full bg-emerald-300 px-4 py-2 text-xs font-black text-[#065F46] shadow-lg">
                    Available
                  </span>

                  <div className="absolute bottom-5 left-5 right-5">
                    <h2 className="text-2xl font-black text-white">
                      {person.full_name}
                    </h2>

                    <p className="mt-1 font-semibold text-white/80">
                      {person.position}
                    </p>
                  </div>
                </div>

                <div className="p-7">
                  <div className="grid grid-cols-2 gap-3">
                    <InfoBox
                      icon={GraduationCap}
                      label="Qualification"
                      value={person.qualification || "Not specified"}
                    />
                    <InfoBox
                      icon={Briefcase}
                      label="Department"
                      value={person.department || "GIU"}
                    />
                  </div>

                  <div className="mt-5 flex items-center gap-2 rounded-2xl bg-slate-50 p-4 dark:bg-white/10">
                    <Star className="text-amber-400" size={20} fill="currentColor" />
                    <span className="font-black text-slate-900 dark:text-white">
                      4.8
                    </span>
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-300">
                      Lecturer Rating
                    </span>
                  </div>

                  <p className="mt-5 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                    {person.bio || "GIU academic staff member."}
                  </p>

                  <div className="mt-6 space-y-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                    <p className="flex items-center gap-2">
                      <Mail size={17} className="text-[#0EA5E9]" />
                      {person.email || "N/A"}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone size={17} className="text-[#0EA5E9]" />
                      {person.phone || "N/A"}
                    </p>
                  </div>

                  <div className="mt-7 flex gap-3">
                    <Link
                      to={`/staff/${person.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-5 py-3 font-black text-white shadow-lg transition hover:scale-105"
                    >
                      View Profile <ArrowRight size={17} />
                    </Link>

                    <a
                      href={`mailto:${person.email || ""}`}
                      className="inline-flex items-center justify-center rounded-full bg-slate-100 px-4 py-3 font-black text-[#065F46] transition hover:bg-slate-200 dark:bg-white/10 dark:text-emerald-300"
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function MiniStat({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
      <h3 className="text-3xl font-black text-emerald-300">{value}</h3>
      <p className="mt-1 text-sm font-bold text-white/70">{label}</p>
    </div>
  );
}

function InfoBox({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/10">
      <Icon className="text-[#0EA5E9]" size={20} />
      <p className="mt-2 text-xs font-bold text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-black text-[#065F46] dark:text-emerald-300">
        {value}
      </p>
    </div>
  );
}