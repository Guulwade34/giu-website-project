import { useEffect, useMemo, useState } from "react";
import {
  Award,
  BarChart3,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  Loader2,
  RefreshCcw,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const categories = [
  "All",
  "Policy",
  "Accreditation",
  "Strategic Plan",
  "Academic Standards",
  "Quality Report",
  "Curriculum Review",
  "Student Feedback",
];

const pillars = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    text: "Maintaining high standards in teaching, learning, curriculum design, and assessment.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    text: "Using reviews, audits, feedback, and evidence to improve university performance.",
  },
  {
    icon: Users,
    title: "Student Success",
    text: "Supporting student achievement, employability, satisfaction, and learning outcomes.",
  },
  {
    icon: ShieldCheck,
    title: "Institutional Accountability",
    text: "Promoting transparency, compliance, governance, and responsible academic management.",
  },
];

const timeline = [
  "University Established",
  "Initial Academic Review",
  "National Recognition",
  "Institutional Audit",
  "Accreditation Compliance",
  "International Standards Review",
];

const objectives = [
  ["Academic Excellence", 92],
  ["Student Success", 90],
  ["Program Review", 88],
  ["Digital Transformation", 78],
  ["Research Quality", 80],
  ["Internationalization", 70],
];

const qualityProcess = [
  {
    icon: ClipboardCheck,
    title: "Planning",
    text: "Define academic standards, quality goals, review schedules, and institutional priorities.",
  },
  {
    icon: Layers,
    title: "Implementation",
    text: "Apply quality policies across teaching, assessment, curriculum, research, and administration.",
  },
  {
    icon: Eye,
    title: "Monitoring",
    text: "Track performance through audits, student feedback, reports, and academic evaluations.",
  },
  {
    icon: BarChart3,
    title: "Evaluation",
    text: "Analyze evidence, identify gaps, compare outcomes, and measure institutional performance.",
  },
  {
    icon: RefreshCcw,
    title: "Improvement",
    text: "Implement corrective actions, update policies, improve programs, and strengthen student outcomes.",
  },
];

const governanceAreas = [
  "Accreditation Readiness",
  "Academic Audits",
  "Curriculum Review",
  "Student Feedback",
  "Institutional Reports",
  "Research Ethics",
  "Assessment Moderation",
  "Policy Compliance",
];

const performanceCards = [
  ["38", "Programs Reviewed"],
  ["24", "Policies Approved"],
  ["12", "Audits Completed"],
  ["89%", "Feedback Rate"],
];

export default function QualityAssurance() {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadItems = async () => {
    try {
      const res = await fetch(`${API_URL}/quality/list.php`);
      const data = await res.json();

      if (data.success) {
        setItems((data.data || []).filter((item) => item.status === "active"));
      }
    } catch (err) {
      console.log("QUALITY LOAD ERROR:", err);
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
      }`
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, search]);

  return (
    <section className="min-h-screen bg-[#F6FAFB] pt-24 dark:bg-[#020617]">
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#031B1E] via-[#065F46] to-[#0CACEF]" />
        <div className="absolute -left-24 top-20 h-96 w-96 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-cyan-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
            <ShieldCheck size={16} />
            Quality Assurance & Accreditation
          </span>

          <h1 className="mt-6 max-w-6xl text-5xl font-black leading-tight md:text-7xl">
            Advancing Academic Quality, Institutional Standards, and Continuous
            Improvement
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">
            GIU is committed to academic excellence, accreditation readiness,
            student-centered education, institutional accountability, and
            internationally aligned quality systems.
          </p>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Stat icon={<FileText />} label="Quality Documents" value={items.length} />
            <Stat
              icon={<Award />}
              label="Accreditation Files"
              value={items.filter((i) => i.category === "Accreditation").length}
            />
            <Stat
              icon={<BookOpenCheck />}
              label="Academic Standards"
              value={items.filter((i) => i.category === "Academic Standards").length}
            />
            <Stat
              icon={<Sparkles />}
              label="Featured Documents"
              value={featured.length}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-14 max-w-7xl px-6">
        <div className="relative z-10 grid gap-6 rounded-[2.5rem] bg-white p-6 shadow-2xl dark:bg-slate-900 md:grid-cols-4">
          <Metric label="Student Satisfaction" value="95%" />
          <Metric label="Program Review Compliance" value="100%" />
          <Metric label="Quality Policies" value={`${items.length}+`} />
          <Metric label="Strategic Cycle" value="2025–2030" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
            Quality Framework
          </p>

          <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white">
            Our Quality Assurance Pillars
          </h2>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-[2.2rem] bg-white p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-900"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-[#0CACEF] dark:bg-cyan-500/10">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-2xl font-black text-slate-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.5rem] bg-white p-8 shadow-xl dark:bg-slate-900">
            <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
              Accreditation Journey
            </p>

            <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white">
              Institutional Quality Timeline
            </h2>

            <div className="mt-8 space-y-5">
              {timeline.map((item, index) => (
                <div key={item} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] text-sm font-black text-white">
                      {index + 1}
                    </div>
                    {index !== timeline.length - 1 && (
                      <div className="h-10 w-1 rounded-full bg-cyan-100 dark:bg-slate-700" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-black text-slate-900 dark:text-white">
                      {item}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                      Quality milestone and institutional development phase.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-white p-8 shadow-xl dark:bg-slate-900">
            <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
              Strategic Objectives
            </p>

            <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white">
              Performance Focus Areas
            </h2>

            <div className="mt-8 space-y-6">
              {objectives.map(([label, value]) => (
                <div key={label}>
                  <div className="flex items-center justify-between">
                    <p className="font-black text-slate-700 dark:text-slate-200">
                      {label}
                    </p>
                    <p className="font-black text-[#0CACEF]">{value}%</p>
                  </div>

                  <div className="mt-3 h-3 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF]"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="text-center">
            <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
              Quality Cycle
            </p>

            <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white">
              Continuous Quality Improvement Process
            </h2>

            <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-600 dark:text-slate-300">
              GIU applies a structured quality cycle to ensure planning,
              implementation, monitoring, evaluation, and improvement across
              academic and administrative functions.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {qualityProcess.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="relative rounded-[2rem] bg-white p-7 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-900"
                >
                  <div className="absolute right-6 top-6 text-5xl font-black text-slate-100 dark:text-slate-800">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-[#0CACEF] dark:bg-cyan-500/10">
                    <Icon size={26} />
                  </div>

                  <h3 className="relative mt-6 text-xl font-black text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.5rem] bg-gradient-to-br from-[#032B44] via-[#065F46] to-[#0CACEF] p-8 text-white shadow-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
              <Building2 size={16} />
              Governance & Compliance
            </span>

            <h2 className="mt-5 text-4xl font-black">
              Strong Governance for Academic Quality
            </h2>

            <p className="mt-5 leading-8 text-white/85">
              GIU strengthens institutional governance through accreditation
              preparation, academic audits, transparent reporting, research
              ethics, student feedback systems, and evidence-based decision
              making.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {governanceAreas.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur"
                >
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span className="font-bold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {performanceCards.map(([value, label]) => (
              <div
                key={label}
                className="rounded-[2rem] bg-white p-8 shadow-xl dark:bg-slate-900"
              >
                <h3 className="text-5xl font-black text-[#065F46] dark:text-white">
                  {value}
                </h3>

                <p className="mt-3 font-bold text-slate-500 dark:text-slate-300">
                  {label}
                </p>

                <div className="mt-5 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {featured.length > 0 && (
          <div className="mt-20 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#065F46] to-[#0CACEF] p-8 text-white shadow-2xl md:p-12">
            <p className="font-black uppercase tracking-[0.25em] text-white/75">
              Featured Document
            </p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black">
              {featured[0].title}
            </h2>

            <p className="mt-5 max-w-4xl leading-8 text-white/85">
              {featured[0].description}
            </p>

            {featured[0].file && (
              <a
                href={`${API_URL}/uploads/quality/${featured[0].file}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-lg"
              >
                <Download size={18} />
                Download Document
              </a>
            )}
          </div>
        )}

        <div className="mt-20 rounded-[2.5rem] bg-white p-8 shadow-xl dark:bg-slate-900">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
                Documents Center
              </p>

              <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white">
                Quality Documents & Institutional Policies
              </h2>

              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
                Browse accreditation documents, policies, academic standards,
                strategic plans, quality reports, and curriculum review files.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
              <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 dark:bg-white/10">
                <Search size={20} className="text-[#0CACEF]" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search quality documents..."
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
        </div>

        {loading ? (
          <div className="mt-10 rounded-[2rem] bg-white p-10 text-center shadow-xl dark:bg-slate-900">
            <Loader2 className="mx-auto animate-spin text-[#0CACEF]" size={36} />
            <p className="mt-3 font-black text-slate-600 dark:text-slate-300">
              Loading quality documents...
            </p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="mt-10 rounded-[2rem] bg-white p-10 text-center shadow-xl dark:bg-slate-900">
            <h3 className="text-2xl font-black text-[#065F46] dark:text-white">
              No Quality Documents Found
            </h3>
            <p className="mt-2 text-slate-500 dark:text-slate-300">
              Add documents from Admin Quality Assurance CMS.
            </p>
          </div>
        ) : (
          <div className="mt-10 overflow-hidden rounded-[2.5rem] bg-white shadow-xl dark:bg-slate-900">
            <div className="hidden grid-cols-[1fr_180px_120px] gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4 font-black text-slate-500 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 md:grid">
              <span>Document</span>
              <span>Category</span>
              <span>Download</span>
            </div>

            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="grid gap-4 border-b border-slate-100 px-6 py-6 last:border-b-0 dark:border-slate-800 md:grid-cols-[1fr_180px_120px] md:items-center"
              >
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-[#0CACEF] dark:bg-cyan-500/10">
                    <FileText size={26} />
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 leading-7 text-slate-600 dark:text-slate-300">
                      {item.description || "No description provided."}
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full bg-cyan-50 px-4 py-2 text-xs font-black uppercase text-[#0CACEF] dark:bg-cyan-500/10">
                  {item.category}
                </span>

                {item.file ? (
                  <a
                    href={`${API_URL}/uploads/quality/${item.file}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-3 font-black text-white shadow-lg"
                  >
                    <Download size={17} />
                    PDF
                  </a>
                ) : (
                  <span className="font-bold text-slate-400">No file</span>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[2.5rem] bg-white p-8 shadow-xl dark:bg-slate-900">
            <p className="font-black uppercase tracking-[0.25em] text-[#0CACEF]">
              Director Message
            </p>

            <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white">
              Message from Quality Assurance Office
            </h2>

            <p className="mt-6 leading-9 text-slate-600 dark:text-slate-300">
              Our commitment is to build a university culture where academic
              quality, institutional accountability, evidence-based improvement,
              and student success remain at the center of every decision. GIU
              continues to strengthen its standards, policies, review systems,
              and learning outcomes to meet national and international
              expectations.
            </p>
          </div>

          <div className="rounded-[2.5rem] bg-gradient-to-br from-[#065F46] to-[#0CACEF] p-8 text-white shadow-xl">
            <h2 className="text-4xl font-black">
              Committed to Excellence, Innovation, and Accountability
            </h2>

            <p className="mt-5 leading-8 text-white/85">
              Quality assurance at GIU supports teaching excellence, student
              success, research integrity, transparent governance, and
              continuous improvement.
            </p>
          </div>
        </div>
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

function Metric({ label, value }) {
  return (
    <div className="rounded-[2rem] bg-slate-50 p-6 text-center dark:bg-slate-800">
      <h3 className="text-4xl font-black text-[#065F46] dark:text-white">
        {value}
      </h3>
      <p className="mt-2 font-bold text-slate-500 dark:text-slate-300">
        {label}
      </p>
    </div>
  );
}