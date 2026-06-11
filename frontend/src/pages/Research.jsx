import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Download,
  FileText,
  Filter,
  GraduationCap,
  Layers,
  LibraryBig,
  LineChart,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const demoResearch = [
  {
    id: 1,
    featured: 1,
    title: "Artificial Intelligence in Higher Education",
    author: "GIU Research Office",
    category: "Technology",
    department: "Faculty of Computer Science",
    published_date: "2026",
    year: "2026",
    downloads: 420,
    citations: 38,
    description:
      "Examining the impact of Artificial Intelligence on teaching, learning, research productivity, and university administration.",
  },
  {
    id: 2,
    title: "Challenges Facing Somali Universities",
    author: "Faculty of Education",
    category: "Education",
    department: "Faculty of Education",
    published_date: "2026",
    year: "2026",
    downloads: 310,
    citations: 21,
    description:
      "A study exploring teaching quality, curriculum development, laboratories, and academic resources in Somali higher education.",
  },
  {
    id: 3,
    title: "Digital Transformation in East Africa",
    author: "Faculty of Computer Science",
    category: "Technology",
    department: "Faculty of Computer Science",
    published_date: "2026",
    year: "2026",
    downloads: 520,
    citations: 44,
    description:
      "Research on digital innovation, e-government, online learning, and technology adoption across East African institutions.",
  },
  {
    id: 4,
    title: "Community Health Awareness in Rural Areas",
    author: "Health Research Unit",
    category: "Health Sciences",
    department: "Faculty of Health Sciences",
    published_date: "2025",
    year: "2025",
    downloads: 280,
    citations: 19,
    description:
      "A practical research paper focused on improving health awareness and access to basic healthcare education in rural communities.",
  },
  {
    id: 5,
    title: "Agricultural Innovation and Food Security",
    author: "Agriculture Research Team",
    category: "Agriculture",
    department: "Faculty of Agriculture",
    published_date: "2025",
    year: "2025",
    downloads: 360,
    citations: 27,
    description:
      "An academic study on climate-smart agriculture, food security, and sustainable farming methods in the Horn of Africa.",
  },
  {
    id: 6,
    title: "Entrepreneurship and Youth Employment",
    author: "Business Research Center",
    category: "Business",
    department: "Faculty of Business",
    published_date: "2024",
    year: "2024",
    downloads: 250,
    citations: 16,
    description:
      "A study examining entrepreneurship education, startup growth, and youth employment opportunities in developing economies.",
  },
];

const stats = [
  {
    label: "Research Papers",
    value: "150+",
    icon: LibraryBig,
  },
  {
    label: "Researchers",
    value: "45+",
    icon: Users,
  },
  {
    label: "Departments",
    value: "18+",
    icon: GraduationCap,
  },
  {
    label: "Downloads",
    value: "5.4K+",
    icon: Download,
  },
];

const portalCategories = [
  "Technology",
  "Education",
  "Health Sciences",
  "Agriculture",
  "Business",
  "Engineering",
];

export default function Research() {
  const [research, setResearch] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [year, setYear] = useState("All");
  const [department, setDepartment] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadResearch() {
      try {
        const res = await fetch(`${API_URL}/research/list.php`);
        const data = await res.json();

       if (data.success) {
  setResearch(data.data || []);
}
      } catch (err) {
  console.log("RESEARCH LOAD ERROR:", err);
  setResearch([]);
} finally {
        setLoading(false);
      }
    }

    loadResearch();
  }, []);

  const categories = useMemo(() => {
    const unique = [
      ...new Set(research.map((item) => item.category).filter(Boolean)),
    ];
    return ["All", ...unique];
  }, [research]);

  const years = useMemo(() => {
    const unique = [
      ...new Set(
        research
          .map((item) => item.year || item.published_date)
          .filter(Boolean)
      ),
    ];
    return ["All", ...unique];
  }, [research]);

  const departments = useMemo(() => {
    const unique = [
      ...new Set(research.map((item) => item.department).filter(Boolean)),
    ];
    return ["All", ...unique];
  }, [research]);

  const featured = research.find((item) => Number(item.featured) === 1) || research[0];

  const filtered = useMemo(() => {
    let data = research.filter((item) => {
      const matchesSearch = `${item.title || ""} ${item.author || ""} ${
        item.category || ""
      } ${item.department || ""} ${item.keywords || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory = category === "All" || item.category === category;
      const matchesYear =
        year === "All" || String(item.year || item.published_date) === String(year);
      const matchesDepartment =
        department === "All" || item.department === department;

      return matchesSearch && matchesCategory && matchesYear && matchesDepartment;
    });

    if (sortBy === "downloads") {
      data = [...data].sort(
        (a, b) => Number(b.downloads || 0) - Number(a.downloads || 0)
      );
    }

    if (sortBy === "citations") {
      data = [...data].sort(
        (a, b) => Number(b.citations || 0) - Number(a.citations || 0)
      );
    }

    if (sortBy === "latest") {
      data = [...data].sort(
        (a, b) =>
          Number(b.year || b.published_date || 0) -
          Number(a.year || a.published_date || 0)
      );
    }

    return data;
  }, [research, search, category, year, department, sortBy]);

  return (
    <section className="min-h-screen bg-[#F6FAFB] pb-24 pt-24 dark:bg-[#020617]">
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#052E2B] via-[#064E3B] to-[#0CACEF]" />
        <div className="absolute -left-24 top-16 h-96 w-96 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-28 lg:px-8">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-5 py-2 text-sm font-black backdrop-blur"
          >
            <Sparkles size={16} />
            GIU Research & Innovation Center
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 max-w-5xl text-5xl font-black leading-tight md:text-7xl"
          >
            Advancing Knowledge Through Research Excellence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-3xl text-lg leading-8 text-white/85"
          >
            Explore academic publications, institutional studies, innovation
            projects, conference papers, and scholarly work from Gedo
            International University.
          </motion.p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-4xl font-black">{item.value}</h3>
                  <p className="mt-1 text-sm font-bold text-white/75">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-14 max-w-7xl px-5 lg:px-8">
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 overflow-hidden rounded-[2.7rem] bg-white shadow-2xl dark:bg-slate-900"
          >
            <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
              <div className="relative min-h-[400px] bg-gradient-to-br from-emerald-50 via-cyan-50 to-white dark:from-slate-800 dark:via-slate-900 dark:to-slate-950">
                {featured.image ? (
                  <img
                    src={`${API_URL}/uploads/research/images/${featured.image}`}
                    alt={featured.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[400px] items-center justify-center">
                    <div className="rounded-[2rem] bg-white p-10 shadow-xl dark:bg-slate-800">
                      <BookOpen size={96} className="text-[#0CACEF]" />
                    </div>
                  </div>
                )}

                <span className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 font-black text-white shadow-xl">
                  <Star size={17} />
                  Featured Research
                </span>
              </div>

              <div className="p-8 md:p-12">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-[#0CACEF]">
                  {featured.category || "Research"}
                </p>

                <h2 className="mt-4 text-3xl font-black leading-tight text-[#065F46] dark:text-white md:text-5xl">
                  {featured.title}
                </h2>

                <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
                  {featured.description || "No abstract provided."}
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  <MiniStat
                    icon={<UserRound size={17} />}
                    label="Author"
                    value={featured.author || "GIU Research Team"}
                  />
                  <MiniStat
                    icon={<Calendar size={17} />}
                    label="Published"
                    value={featured.published_date || featured.year || "2026"}
                  />
                  <MiniStat
                    icon={<Award size={17} />}
                    label="Citations"
                    value={featured.citations || 0}
                  />
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to={`/research/${featured.slug || featured.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white shadow-lg transition hover:scale-105"
                  >
                    Read Research
                    <ArrowRight size={18} />
                  </Link>

                  {featured.pdf_file && (
                    <a
                      href={`${API_URL}/uploads/research/pdfs/${featured.pdf_file}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-red-50 px-7 py-4 font-black text-red-600 transition hover:bg-red-600 hover:text-white"
                    >
                      <Download size={18} />
                      PDF
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mt-10 rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/80">
          <div className="mb-5 flex items-center gap-2 font-black text-slate-900 dark:text-white">
            <Filter size={19} className="text-[#0CACEF]" />
            Advanced Research Filters
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr_0.7fr_0.9fr_0.8fr]">
            <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 dark:bg-white/10">
              <Search size={20} className="text-[#0CACEF]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, author, department, keywords..."
                className="w-full bg-transparent font-semibold outline-none dark:text-white"
              />
            </div>

            <SelectBox value={category} onChange={setCategory} options={categories} />
            <SelectBox value={year} onChange={setYear} options={years} />
            <SelectBox value={department} onChange={setDepartment} options={departments} />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-2xl bg-slate-100 px-5 py-4 font-black text-slate-700 outline-none dark:bg-white/10 dark:text-white"
            >
              <option value="latest">Latest</option>
              <option value="downloads">Most Downloaded</option>
              <option value="citations">Most Cited</option>
            </select>
          </div>
        </div>

        <div className="mt-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
                Explore Fields
              </p>
              <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
                Research Categories
              </h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {portalCategories.map((item, index) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-[1.7rem] p-5 text-left shadow-lg transition hover:-translate-y-2 hover:shadow-2xl ${
                  category === item
                    ? "bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white"
                    : "bg-white text-slate-800 dark:bg-slate-900 dark:text-white"
                }`}
              >
                <Layers size={24} />
                <p className="mt-4 font-black">{item}</p>
                <p className="mt-1 text-xs opacity-70">Academic publications</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <AnalyticsCard
            icon={<TrendingUp />}
            label="Most Downloaded"
            value="AI in Higher Education"
          />
          <AnalyticsCard
            icon={<Award />}
            label="Most Cited"
            value="Digital Transformation"
          />
          <AnalyticsCard
            icon={<Calendar />}
            label="Latest Year"
            value={years[1] || "2026"}
          />
          <AnalyticsCard
            icon={<LineChart />}
            label="Total Results"
            value={filtered.length}
          />
        </div>

        <div className="mt-12">
          {loading ? (
            <div className="rounded-[2rem] bg-white p-10 text-center font-black text-slate-500 shadow-lg dark:bg-slate-900">
              Loading research...
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-[2rem] bg-white p-10 text-center shadow-lg dark:bg-slate-900">
              <h3 className="text-2xl font-black text-[#065F46] dark:text-white">
                No Research Found
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-300">
                Try another keyword or category.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
                    Publications
                  </p>
                  <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
                    Latest Research Papers
                  </h2>
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {filtered.map((item, index) => (
                  <ResearchCard key={item.id || index} item={item} index={index} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function SelectBox({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-2xl bg-slate-100 px-5 py-4 font-black text-slate-700 outline-none dark:bg-white/10 dark:text-white"
    >
      {options.map((item) => (
        <option key={item}>{item}</option>
      ))}
    </select>
  );
}

function MiniStat({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/10">
      <div className="flex items-center gap-2 text-[#0CACEF]">{icon}</div>
      <p className="mt-2 text-xs font-black uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <p className="mt-1 font-black text-slate-900 dark:text-white">{value}</p>
    </div>
  );
}

function AnalyticsCard({ icon, label, value }) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl dark:bg-slate-900">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-[#0CACEF] dark:bg-cyan-500/10">
        {icon}
      </div>
      <p className="mt-4 text-sm font-black uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <h3 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
        {value}
      </h3>
    </div>
  );
}

function ResearchCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group overflow-hidden rounded-[2.2rem] bg-white shadow-xl transition duration-500 hover:-translate-y-3 hover:shadow-2xl dark:bg-slate-900"
    >
      <div className="relative h-60 bg-slate-100 dark:bg-slate-800">
        {item.image ? (
          <img
            src={`${API_URL}/uploads/research/images/${item.image}`}
            alt={item.title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan-50 via-emerald-50 to-white dark:from-slate-800 dark:to-slate-900">
            <FileText size={64} className="text-[#0CACEF]" />
          </div>
        )}

        <div className="absolute left-5 top-5 flex gap-2">
          {Number(item.featured) === 1 && (
            <span className="rounded-full bg-amber-400 px-4 py-2 text-xs font-black text-white shadow-lg">
              Featured
            </span>
          )}

          <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-black text-[#065F46] shadow-lg backdrop-blur">
            {item.category || "Research"}
          </span>
        </div>
      </div>

      <div className="p-6">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-[#0CACEF]">
          {item.department || "Gedo International University"}
        </p>

        <h3 className="mt-3 line-clamp-2 text-2xl font-black leading-tight text-slate-900 dark:text-white">
          {item.title}
        </h3>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-bold text-slate-500 dark:text-slate-300">
          <span className="inline-flex items-center gap-2">
            <UserRound size={15} />
            {item.author || "GIU Research Team"}
          </span>

          <span className="inline-flex items-center gap-2">
            <Calendar size={15} />
            {item.published_date || item.year || "No date"}
          </span>
        </div>

        <p className="mt-4 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
          {item.description || "No abstract provided."}
        </p>

        <div className="mt-5 flex items-center gap-3 text-xs font-black text-slate-500 dark:text-slate-300">
          <span className="rounded-full bg-slate-100 px-3 py-2 dark:bg-white/10">
            {item.downloads || 0} Downloads
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-2 dark:bg-white/10">
            {item.citations || 0} Citations
          </span>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            to={`/research/${item.slug || item.id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-5 py-3 font-black text-white shadow-lg transition hover:scale-105"
          >
            Read
            <ArrowRight size={16} />
          </Link>

          {item.pdf_file && (
            <a
              href={`${API_URL}/uploads/research/pdfs/${item.pdf_file}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-red-50 px-5 py-3 font-black text-red-600 transition hover:bg-red-600 hover:text-white"
            >
              <Download size={17} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}