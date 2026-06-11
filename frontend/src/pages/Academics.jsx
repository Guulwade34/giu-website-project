import { Link } from "react-router-dom";
import {
  BookOpen,
  Search,
  Layers3,
  UserRound,
  School,
} from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import api from "../services/api";
import heroBg from "../assets/giu1.png";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

function normalize(text = "") {
  return String(text)
    .toLowerCase()
    .replace("faculty of ", "")
    .replace("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getFacultySlug(programFaculty = "", faculties = []) {
  const p = normalize(programFaculty);

  const match = faculties.find((f) => {
    const name = normalize(f.name);
    const slug = normalize(f.slug);

    return (
      name === p ||
      slug === p ||
      name.includes(p) ||
      p.includes(name)
    );
  });

  return match?.slug || `faculty-of-${p}`;
}

const translations = {
  EN: {
    badge: "GIU Academics",
    breadcrumb: "Academics",
    title: "Academic Programs",
    desc: "Explore GIU faculties and programs designed to prepare students with practical knowledge, professional skills, and leadership capacity.",
    search: "Search faculties or programs...",
    noResults: "No programs found",
    noResultsText: "Add programs from the admin dashboard.",
    facultyOf: "Faculty of",
    duration: "Duration",
    fees: "Fees",
    viewDetails: "View Program Details",
    viewFaculty: "View Faculty",
    ready: "Ready to Start Your Journey?",
    applyText: "Apply today and join Gedo International University.",
    apply: "Apply for Admission",
    contactAdmissions: "Contact Admissions",
    heroStats: ["Programs", "Faculties", "Students"],
  },
  SO: {
    badge: "Waxbarashada GIU",
    breadcrumb: "Bogga Hore / Waxbarashada",
    title: "Barnaamijyada Waxbarashada",
    desc: "Baadh kulliyadaha iyo barnaamijyada GIU oo loogu talagalay inay ardayda siiyaan aqoon la taaban karo, xirfado shaqo, iyo hoggaan.",
    search: "Raadi kulliyad ama barnaamij...",
    noResults: "Wax barnaamij ah lama helin",
    noResultsText: "Barnaamijyada ka geli admin dashboard-ka.",
    facultyOf: "Kulliyadda",
    duration: "Muddo",
    fees: "Kharash",
    viewDetails: "Eeg Faahfaahinta Barnaamijka",
    viewFaculty: "Eeg Kulliyadda",
    ready: "Diyaar ma u tahay inaad bilowdo safarkaaga?",
    applyText: "Maanta codso oo ku biir Jaamacadda Caalamiga ah ee Gedo.",
    apply: "Codso Isdiiwaangelin",
    contactAdmissions: "La xiriir Admissions",
    heroStats: ["Barnaamijyo", "Kulliyado", "Arday"],
  },
  AR: {
    badge: "أكاديميات GIU",
    breadcrumb: "الرئيسية / الأكاديميات",
    title: "البرامج الأكاديمية",
    desc: "استكشف كليات وبرامج GIU المصممة لإعداد الطلاب بالمعرفة العملية والمهارات المهنية والقدرة القيادية.",
    search: "ابحث عن كلية أو برنامج...",
    noResults: "لم يتم العثور على برامج",
    noResultsText: "أضف البرامج من لوحة التحكم.",
    facultyOf: "كلية",
    duration: "المدة",
    fees: "الرسوم",
    viewDetails: "عرض تفاصيل البرنامج",
    viewFaculty: "عرض الكلية",
    ready: "هل أنت مستعد لبدء رحلتك؟",
    applyText: "قدّم اليوم وانضم إلى جامعة جدو الدولية.",
    apply: "قدّم للقبول",
    contactAdmissions: "اتصل بالقبول",
    heroStats: ["برامج", "كليات", "طلاب"],
  },
};

function getFacultyImage(programFaculty = "", faculties = []) {
  const p = normalize(programFaculty);

  const match = faculties.find((f) => {
    const name = normalize(f.name);
    const slug = normalize(f.slug);

    return name === p || slug === p || name.includes(p) || p.includes(name);
  });

  return match?.image ? `${API_URL}/uploads/faculties/${match.image}` : "";
}
export default function Academics() {
  const { language } = useLanguage();
  const text = translations[language] || translations.EN;

  const [search, setSearch] = useState("");
  const [dbPrograms, setDbPrograms] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);

  const lang = language === "SO" ? "so" : language === "AR" ? "ar" : "en";

  useEffect(() => {
    async function loadData() {
      try {
        const [programRes, facultyRes] = await Promise.all([
          api.get("/programs/list.php"),
          fetch(`${API_URL}/faculties/list.php`).then((res) => res.json()),
        ]);

        if (programRes.data.success) setDbPrograms(programRes.data.data || []);
        if (facultyRes.success) setFaculties(facultyRes.data || []);
      } catch (err) {
        console.log("ACADEMICS LOAD ERROR:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const programs = dbPrograms.map((program) => ({
    id: program.id,
    slug: program.slug,
    faculty:
      program[`faculty_${lang}`] ||
      program.faculty_en ||
      program.faculty ||
      "General",
    title:
      program[`title_${lang}`] ||
      program.title_en ||
      program.title ||
      "Untitled Program",
    desc:
      program[`description_${lang}`] ||
      program.description_en ||
      program.description ||
      "No description provided.",
    duration:
      program[`duration_${lang}`] ||
      program.duration_en ||
      program.duration ||
      "Not specified",
    fee: program[`fee_${lang}`] || program.fee_en || text.contactAdmissions,
    image: program.image,
  }));

  const facultiesCount = new Set(programs.map((p) => p.faculty).filter(Boolean)).size;

  const filtered = programs.filter((p) =>
    `${p.title} ${p.faculty} ${p.desc} ${p.duration} ${p.fee}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section
      dir={language === "AR" ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-50 pb-24 pt-24 dark:bg-[#020617]"
    >
      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#0CACEF]/65" />
        <div className="absolute inset-0 bg-slate-950/35" />

        <div className="relative mx-auto max-w-7xl px-5 py-28 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-cyan-100">
              {text.breadcrumb}
            </p>

            <span className="inline-block rounded-full bg-cyan-100 px-4 py-2 text-sm font-black text-[#075985] shadow-lg">
              {text.badge}
            </span>

            <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-tight text-white md:text-6xl">
              {text.title}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/95">
              {text.desc}
            </p>

            <div className="mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
              <HeroStat icon={Layers3} value={`${programs.length}+`} label={text.heroStats[0]} />
              <HeroStat icon={School} value={`${facultiesCount}+`} label={text.heroStats[1]} />
              <HeroStat icon={UserRound} value="1200+" label={text.heroStats[2]} />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-2xl px-5">
        <div className="flex items-center gap-3 rounded-2xl border border-cyan-100 bg-white px-5 py-4 shadow-lg dark:border-white/10 dark:bg-white/10">
          <Search className="text-[#0CACEF]" size={22} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={text.search}
            className="w-full bg-transparent font-semibold text-slate-700 outline-none placeholder:text-slate-400 dark:text-white"
          />
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 lg:px-8">
        {loading ? (
          <div className="rounded-[2rem] bg-white p-10 text-center font-black text-slate-500 shadow-lg dark:bg-white/10 dark:text-slate-300">
            Loading programs...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-10 text-center shadow-lg dark:bg-white/10">
            <h3 className="text-2xl font-black text-[#075985] dark:text-cyan-300">
              {text.noResults}
            </h3>
            <p className="mt-2 text-slate-500 dark:text-slate-300">
              {text.noResultsText}
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="group overflow-hidden rounded-[2rem] border border-cyan-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-white/10"
              >
                {getFacultyImage(program.faculty, faculties) ? (
  <div className="relative h-56 overflow-hidden">
    <img
      src={getFacultyImage(program.faculty, faculties)}
      alt={program.faculty}
      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
    />
  </div>
) : program.image ? (
  <div className="relative h-56 overflow-hidden">
    <img
      src={`${API_URL}/uploads/programs/${program.image}`}
      alt={program.title}
      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
    />
  </div>
) : (
                  <div className="p-7 pb-0">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-[#0CACEF] text-white shadow-lg">
                      <BookOpen size={30} />
                    </div>
                  </div>
                )}

                <div className="p-7">
                  <p className="text-xs font-black uppercase tracking-wide text-[#0CACEF]">
                    {text.facultyOf} {program.faculty}
                  </p>

                  <h3 className="mt-3 text-xl font-black text-slate-900 transition group-hover:text-[#0CACEF] dark:text-white">
                    {program.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                    {program.desc}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-cyan-50 p-4 dark:bg-white/10">
                      <p className="text-xs font-bold text-slate-400">{text.duration}</p>
                      <p className="mt-1 font-black text-[#075985] dark:text-cyan-300">
                        {program.duration}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-cyan-50 p-4 dark:bg-white/10">
                      <p className="text-xs font-bold text-slate-400">{text.fees}</p>
                      <p className="mt-1 font-black text-[#075985] dark:text-cyan-300">
                        {program.fee}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/program/${program.id}`}
                    className="mt-6 block rounded-full bg-gradient-to-r from-cyan-400 to-[#0CACEF] px-5 py-3 text-center font-black text-white shadow-lg transition hover:scale-105"
                  >
                    {text.viewDetails}
                  </Link>

                  <Link
                 to={`/faculty/${getFacultySlug(program.faculty, faculties)}`}
                    className="mt-3 block rounded-full border border-cyan-200 px-5 py-3 text-center font-black text-[#0CACEF] transition hover:bg-[#0CACEF] hover:text-white"
                  >
                    {text.viewFaculty}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto mt-20 max-w-4xl rounded-[2rem] bg-gradient-to-r from-cyan-400 to-[#0CACEF] px-6 py-12 text-center text-white shadow-2xl">
        <h2 className="text-3xl font-black">{text.ready}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-white/90">{text.applyText}</p>

        <Link
          to="/admissions"
          className="mt-6 inline-block rounded-full bg-white px-8 py-4 font-black text-[#075985] shadow-lg transition hover:scale-105"
        >
          {text.apply}
        </Link>
      </div>
    </section>
  );
}

function HeroStat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-[1.7rem] border border-white/20 bg-white/15 p-6 backdrop-blur-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-200 text-[#075985] shadow-lg">
        <Icon size={28} />
      </div>

      <h3 className="mt-5 text-4xl font-black text-white">{value}</h3>
      <p className="mt-2 font-semibold text-white/85">{label}</p>
    </div>
  );
}