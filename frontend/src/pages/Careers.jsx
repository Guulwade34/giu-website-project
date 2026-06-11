import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  Handshake,
  Loader2,
  Search,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const categories = [
  "All",
  "Internship",
  "Career Counseling",
  "Employer Partnership",
  "Graduate Employment",
  "Alumni Mentorship",
  "Career Event",
];

const iconMap = {
  Internship: BriefcaseBusiness,
  "Employer Partnership": Building2,
  "Graduate Employment": GraduationCap,
  "Alumni Mentorship": Handshake,
  "Career Counseling": Target,
  "Career Event": Users,
};

export default function Careers() {
  const [services, setServices] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadServices = async () => {
    try {
      const res = await fetch(`${API_URL}/careers/list.php`);
      const data = await res.json();

      if (data.success) {
        setServices(
          (data.data || []).filter((item) => item.status === "active")
        );
      }
    } catch (err) {
      console.log("CAREERS LOAD ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const filteredServices = useMemo(() => {
    return services.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchesSearch = `${item.title || ""} ${item.category || ""} ${
        item.description || ""
      } ${item.content || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [services, activeCategory, search]);

  return (
    <section className="min-h-screen bg-[#F6FAFB] pt-24 dark:bg-[#020617]">
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#052E2B] via-[#065F46] to-[#0CACEF]" />

        <div className="relative mx-auto max-w-7xl px-6 py-28">
          <span className="inline-flex rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
            Career Development Center
          </span>

          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            Preparing Students for Careers, Leadership, and Impact
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">
            GIU Career Development Center supports students and graduates with
            internships, career guidance, employer connections, job readiness,
            and professional development.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-xl"
            >
              Apply Now
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/alumni"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-7 py-4 font-black text-white backdrop-blur hover:bg-white/25"
            >
              Alumni Network
            </Link>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <HeroStat label="Career Services" value={services.length} />
            <HeroStat
              label="Internships"
              value={services.filter((s) => s.category === "Internship").length}
            />
            <HeroStat
              label="Employer Partners"
              value={
                services.filter((s) => s.category === "Employer Partnership")
                  .length
              }
            />
            <HeroStat
              label="Featured"
              value={services.filter((s) => Number(s.featured) === 1).length}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
            Career Services
          </p>

          <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white">
            From Classroom to Career
          </h2>

          <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-600 dark:text-slate-300">
            Explore career services, internships, mentorship, employer
            partnerships, and graduate employment support offered by GIU.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 rounded-[2rem] bg-white p-5 shadow-xl dark:bg-slate-900 lg:grid-cols-[1fr_280px]">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 dark:bg-white/10">
            <Search size={20} className="text-[#0CACEF]" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search career services..."
              className="w-full bg-transparent font-semibold outline-none dark:text-white"
            />
          </div>

          <select
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            className="rounded-2xl bg-slate-100 px-5 py-4 font-black text-slate-700 outline-none dark:bg-white/10 dark:text-white"
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="mt-12 rounded-[2rem] bg-white p-10 text-center shadow-xl dark:bg-slate-900">
            <Loader2 className="mx-auto animate-spin text-[#0CACEF]" size={36} />

            <p className="mt-3 font-black text-slate-600 dark:text-slate-300">
              Loading career services...
            </p>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="mt-12 rounded-[2rem] bg-white p-10 text-center shadow-xl dark:bg-slate-900">
            <h3 className="text-2xl font-black text-[#065F46] dark:text-white">
              No Career Services Found
            </h3>

            <p className="mt-2 text-slate-500 dark:text-slate-300">
              Add services from Admin Careers CMS.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {filteredServices.map((item) => {
              const Icon = iconMap[item.category] || BriefcaseBusiness;
              const imageUrl = item.image
                ? `${API_URL}/uploads/careers/${item.image}`
                : "";

              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-[2.2rem] bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-900"
                >
                  {imageUrl ? (
                    <Link
                      to={`/careers/${item.id}`}
                      className="block h-56 overflow-hidden"
                    >
                      <img
                        src={imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-700 hover:scale-110"
                      />
                    </Link>
                  ) : (
                    <div className="p-8 pb-0">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-[#0CACEF] dark:bg-cyan-500/10">
                        <Icon size={30} />
                      </div>
                    </div>
                  )}

                  <div className="p-8">
                    {imageUrl && (
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-[#0CACEF] dark:bg-cyan-500/10">
                        <Icon size={26} />
                      </div>
                    )}

                    <p className="font-black uppercase tracking-[0.18em] text-[#0CACEF]">
                      {item.category}
                    </p>

                    <h3 className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 line-clamp-4 leading-7 text-slate-600 dark:text-slate-300">
                      {item.description || "No description provided."}
                    </p>

                    <div className="mt-5 space-y-2">
                      {String(item.activities || "")
                        .split("\n")
                        .filter(Boolean)
                        .slice(0, 3)
                        .map((activity, index) => (
                          <p
                            key={index}
                            className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-[#0CACEF]"
                            />
                            {activity}
                          </p>
                        ))}
                    </div>

                    <Link
                      to={`/careers/${item.id}`}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-3 font-black text-white shadow-lg transition hover:scale-105"
                    >
                      Read More
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function HeroStat({ label, value }) {
  return (
    <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
      <h3 className="text-4xl font-black text-white">{value}</h3>
      <p className="mt-1 text-sm font-bold text-white/75">{label}</p>
    </div>
  );
}