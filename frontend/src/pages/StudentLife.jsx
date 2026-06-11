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
  Star,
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

export default function Careers() {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadItems = async () => {
    try {
      const res = await fetch(`${API_URL}/careers/list.php`);
      const data = await res.json();

      if (data.success) {
        setItems((data.data || []).filter((item) => item.status === "active"));
      }
    } catch (err) {
      console.log("CAREERS LOAD ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const featured = items.filter((item) => Number(item.featured) === 1);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchesSearch = `${item.title || ""} ${item.category || ""} ${
        item.description || ""
      } ${item.content || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, search]);

  return (
    <section className="min-h-screen bg-[#F6FAFB] pt-24 dark:bg-[#020617]">
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#052E2B] via-[#065F46] to-[#0CACEF]" />
        <div className="absolute -left-24 top-20 h-96 w-96 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-cyan-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
            <BriefcaseBusiness size={16} />
            Career Development Center
          </span>

          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            Preparing Students for Careers, Leadership, and Impact
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">
            GIU supports students and graduates with internships, employer
            partnerships, career counseling, mentorship, job readiness, and
            professional development.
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
            <Stat icon={<BriefcaseBusiness />} label="Career Services" value={items.length} />
            <Stat
              icon={<GraduationCap />}
              label="Graduate Support"
              value={items.filter((i) => i.category === "Graduate Employment").length}
            />
            <Stat
              icon={<Handshake />}
              label="Partnerships"
              value={items.filter((i) => i.category === "Employer Partnership").length}
            />
            <Stat icon={<Star />} label="Featured Programs" value={featured.length} />
          </div>
        </div>
      </div>

      {featured.length > 0 && (
        <div className="mx-auto -mt-14 max-w-7xl px-6">
          <div className="relative z-10 overflow-hidden rounded-[2.5rem] bg-white shadow-2xl dark:bg-slate-900">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative h-[420px] bg-slate-100">
                {featured[0].image ? (
                  <img
                    src={`${API_URL}/uploads/careers/${featured[0].image}`}
                    alt={featured[0].title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan-50 to-emerald-50">
                    <BriefcaseBusiness size={80} className="text-[#0CACEF]" />
                  </div>
                )}

                <span className="absolute left-6 top-6 rounded-full bg-amber-400 px-5 py-3 text-sm font-black text-white shadow-xl">
                  Featured Career Service
                </span>
              </div>

              <div className="p-8 md:p-12">
                <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
                  {featured[0].category}
                </p>

                <h2 className="mt-4 text-4xl font-black text-slate-900 dark:text-white">
                  {featured[0].title}
                </h2>

                <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
                  {featured[0].description}
                </p>

                <div className="mt-7 grid gap-3">
                  {String(featured[0].benefits || "")
                    .split("\n")
                    .filter(Boolean)
                    .slice(0, 4)
                    .map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"
                      >
                        <CheckCircle2 className="text-[#0CACEF]" size={20} />
                        <span className="font-bold text-slate-700 dark:text-slate-300">
                          {benefit}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-[2rem] bg-white p-5 shadow-xl dark:bg-slate-900">
          <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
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
        </div>

        <div className="mt-12">
          <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
            Career Services
          </p>

          <h2 className="mt-2 text-4xl font-black text-slate-900 dark:text-white">
            From Classroom to Career
          </h2>
        </div>

        {loading ? (
          <div className="mt-10 rounded-[2rem] bg-white p-10 text-center shadow-xl dark:bg-slate-900">
            <Loader2 className="mx-auto animate-spin text-[#0CACEF]" size={36} />
            <p className="mt-3 font-black text-slate-600 dark:text-slate-300">
              Loading career services...
            </p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="mt-10 rounded-[2rem] bg-white p-10 text-center shadow-xl dark:bg-slate-900">
            <h3 className="text-2xl font-black text-[#065F46] dark:text-white">
              No Career Services Found
            </h3>
            <p className="mt-2 text-slate-500 dark:text-slate-300">
              Add services from Admin Careers CMS.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-[2.2rem] bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-900"
              >
                <div className="relative h-60 bg-slate-100">
                  {item.image ? (
                    <img
                      src={`${API_URL}/uploads/careers/${item.image}`}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan-50 to-emerald-50 dark:from-slate-800 dark:to-slate-900">
                      <BriefcaseBusiness size={58} className="text-[#0CACEF]" />
                    </div>
                  )}

                  <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                    <span className="rounded-full bg-white px-4 py-2 text-xs font-black text-[#065F46] shadow">
                      {item.category}
                    </span>

                    {Number(item.featured) === 1 && (
                      <span className="rounded-full bg-amber-400 px-4 py-2 text-xs font-black text-white shadow">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 line-clamp-4 leading-7 text-slate-600 dark:text-slate-300">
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
                          <CheckCircle2 size={16} className="text-[#0CACEF]" />
                          {activity}
                        </p>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
      <div className="text-white [&_svg]:h-7 [&_svg]:w-7">{icon}</div>
      <h3 className="mt-4 text-4xl font-black">{value}</h3>
      <p className="mt-1 text-sm font-bold text-white/75">{label}</p>
    </div>
  );
}