import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Mail,
  Microscope,
  School,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import api from "../services/api";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

function img(path, folder) {
  return path ? `${API_URL}/uploads/${folder}/${path}` : "";
}

function normalize(text = "") {
  return String(text)
    .toLowerCase()
    .replace("faculty of ", "")
    .replace("faculty-of-", "")
    .replace("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const facultyFeatureMap = {
  "faculty-of-computer-science": [
    { title: "Software Engineering", desc: "Modern application development", icon: BookOpen, color: "from-emerald-400 to-teal-500" },
    { title: "Artificial Intelligence", desc: "Machine learning & AI systems", icon: Activity, color: "from-sky-400 to-blue-500" },
    { title: "Cyber Security", desc: "Digital protection & networking", icon: ShieldCheck, color: "from-violet-400 to-purple-500" },
    { title: "Data Science", desc: "Big data & analytics", icon: Microscope, color: "from-pink-400 to-rose-500" },
    { title: "Web Technologies", desc: "Frontend & backend systems", icon: GraduationCap, color: "from-orange-400 to-amber-500" },
    { title: "Cloud Computing", desc: "Scalable cloud infrastructure", icon: Briefcase, color: "from-cyan-400 to-blue-500" },
  ],
  "faculty-of-health-sciences": [
    { title: "Public Health", desc: "Community health & prevention", icon: HeartPulse, color: "from-emerald-400 to-teal-500" },
    { title: "Medical Support", desc: "Clinical training & healthcare", icon: Stethoscope, color: "from-sky-400 to-blue-500" },
    { title: "Laboratory Sciences", desc: "Medical lab research", icon: Microscope, color: "from-violet-400 to-purple-500" },
    { title: "Healthcare Management", desc: "Hospital administration", icon: Activity, color: "from-pink-400 to-rose-500" },
    { title: "Nursing Sciences", desc: "Professional patient care", icon: Users, color: "from-orange-400 to-amber-500" },
    { title: "Health Education", desc: "Community awareness programs", icon: GraduationCap, color: "from-cyan-400 to-blue-500" },
  ],
  "faculty-of-business-administration": [
    { title: "Accounting", desc: "Financial reporting & auditing", icon: Briefcase, color: "from-emerald-400 to-teal-500" },
    { title: "Marketing", desc: "Digital & business marketing", icon: Activity, color: "from-sky-400 to-blue-500" },
    { title: "Entrepreneurship", desc: "Startup & innovation skills", icon: Award, color: "from-violet-400 to-purple-500" },
    { title: "Business Management", desc: "Leadership & administration", icon: Users, color: "from-pink-400 to-rose-500" },
    { title: "Finance", desc: "Investment & banking", icon: ShieldCheck, color: "from-orange-400 to-amber-500" },
    { title: "Economics", desc: "Economic analysis & planning", icon: BookOpen, color: "from-cyan-400 to-blue-500" },
  ],
  "faculty-of-education": [
    { title: "Teaching Methods", desc: "Modern classroom learning", icon: GraduationCap, color: "from-emerald-400 to-teal-500" },
    { title: "Curriculum Design", desc: "Educational planning systems", icon: BookOpen, color: "from-sky-400 to-blue-500" },
    { title: "Child Education", desc: "Student-centered development", icon: Users, color: "from-violet-400 to-purple-500" },
    { title: "Educational Leadership", desc: "School administration skills", icon: Award, color: "from-pink-400 to-rose-500" },
    { title: "Research & Assessment", desc: "Academic evaluation systems", icon: Activity, color: "from-orange-400 to-amber-500" },
    { title: "Teacher Development", desc: "Professional educator growth", icon: School, color: "from-cyan-400 to-blue-500" },
  ],
  "faculty-of-sharia-and-law": [
    { title: "Islamic Law", desc: "Sharia principles & fiqh", icon: BookOpen, color: "from-emerald-400 to-teal-500" },
    { title: "Civil Law", desc: "Justice & legal systems", icon: ShieldCheck, color: "from-sky-400 to-blue-500" },
    { title: "Legal Writing", desc: "Professional documentation", icon: GraduationCap, color: "from-violet-400 to-purple-500" },
    { title: "Court Practice", desc: "Judicial procedures", icon: Briefcase, color: "from-pink-400 to-rose-500" },
    { title: "Family Law", desc: "Marriage & social law", icon: Users, color: "from-orange-400 to-amber-500" },
    { title: "Community Justice", desc: "Public legal awareness", icon: Activity, color: "from-cyan-400 to-blue-500" },
  ],
};

const defaultFeatures = [
  { title: "Quality Education", desc: "Professional academic learning", icon: BookOpen, color: "from-emerald-400 to-teal-500" },
  { title: "Practical Training", desc: "Real skills development", icon: Stethoscope, color: "from-sky-400 to-blue-500" },
  { title: "Research Excellence", desc: "Innovation and discovery", icon: Microscope, color: "from-violet-400 to-purple-500" },
  { title: "Career Growth", desc: "Future-ready pathways", icon: Briefcase, color: "from-pink-400 to-rose-500" },
  { title: "Student Support", desc: "Guidance and mentorship", icon: Users, color: "from-orange-400 to-amber-500" },
  { title: "Academic Leadership", desc: "Strong university standards", icon: ShieldCheck, color: "from-cyan-400 to-blue-500" },
];

export default function FacultyDetail() {
  const { slug } = useParams();

  const [faculties, setFaculties] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [facRes, progRes, staffRes] = await Promise.all([
          fetch(`${API_URL}/faculties/list.php`).then((res) => res.json()),
          api.get("/programs/list.php"),
          fetch(`${API_URL}/staff/list.php`).then((res) => res.json()),
        ]);

        if (facRes.success) setFaculties(facRes.data || []);
        if (progRes.data?.success) setPrograms(progRes.data.data || []);
        if (staffRes.success) setStaff(staffRes.data || []);
      } catch (err) {
        console.log("FACULTY DETAILS ERROR:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const faculty = useMemo(() => {
    const routeSlug = String(slug || "").trim().toLowerCase();

    return (
      faculties.find((item) => {
        const dbSlug = String(item.slug || "").trim().toLowerCase();
        return dbSlug === routeSlug;
      }) || null
    );
  }, [faculties, slug]);

  const facultyKey = normalize(faculty?.name || slug);

  const facultyPrograms = programs.filter((program) => {
    const pFaculty = normalize(
      program.faculty_en || program.faculty || program.faculty_ar || ""
    );

    return pFaculty === facultyKey;
  });

  const facultyStaff = staff.filter((person) => {
    const dept = normalize(person.department || "");
    return dept === facultyKey;
  });

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 px-5 pt-40 text-center dark:bg-[#020617]">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-10 font-black text-slate-500 shadow-xl dark:bg-white/10 dark:text-white">
          Loading Faculty...
        </div>
      </section>
    );
  }

  if (!faculty) {
    return (
      <section className="min-h-screen bg-slate-50 px-5 pt-40 text-center dark:bg-[#020617]">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-10 shadow-xl dark:bg-white/10">
          <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
            Faculty Not Found
          </h2>

          <Link
            to="/academics"
            className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white"
          >
            Back to Academics
          </Link>
        </div>
      </section>
    );
  }

  const healthScienceImage = "/src/assets/health-science-team.png";

  const facultyImage =
    faculty.slug === "faculty-of-health-sciences"
      ? healthScienceImage
      : img(faculty.image, "faculties");

  const activeFeatures = facultyFeatureMap[faculty.slug] || defaultFeatures;

  return (
    <section className="min-h-screen bg-[#F6FAFB] pb-24 pt-8 dark:bg-[#020617]">
      <div className="mx-auto max-w-[1800px] px-5 lg:px-6">
        <Link
          to="/academics"
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-black text-[#065F46] shadow-md transition hover:bg-emerald-50 dark:bg-white/10 dark:text-emerald-300"
        >
          <ArrowLeft size={18} />
          Back to Academics
        </Link>

        <div
  className="relative min-h-[720px] overflow-hidden rounded-[2.5rem] bg-slate-950 shadow-2xl"
>
  {/* BACKGROUND IMAGE */}
  <div
    className="absolute inset-0"
    style={{
      backgroundImage: facultyImage ? `url(${facultyImage})` : "none",
    backgroundSize:
  faculty.slug === "faculty-of-health-sciences"
    ? "auto 115%"
    : "cover",
      backgroundRepeat: "no-repeat",
      backgroundPosition:
        faculty.slug === "faculty-of-health-sciences"
          ? "right bottom"
          : "center",
      transform:
        faculty.slug === "faculty-of-health-sciences"
          ? "scale(1.02)"
          : "scale(1)",
    }}
  />

  {/* PREMIUM OVERLAY */}
 <div className="absolute inset-0 bg-gradient-to-r from-[#052e28]/96 via-[#064e3b]/35 to-transparent" />

  {/* EXTRA DEPTH */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(16,185,129,0.18),transparent_45%)]" />

  {/* LIGHT EFFECT */}
  <div className="absolute right-[18%] top-[8%] h-[420px] w-[420px] rounded-full bg-emerald-400/10 blur-[120px]" />

  {/* BOTTOM FADE */}
  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#052e28]/90 via-[#064e3b]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

          <div className="absolute left-[33%] top-[6%] hidden text-emerald-300/20 lg:block">
            <svg
              width="430"
              height="430"
              viewBox="0 0 430 430"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <polygon
                points="215,40 335,110 335,250 215,320 95,250 95,110"
                stroke="currentColor"
                strokeWidth="2"
              />
              <polygon
                points="215,95 285,135 285,215 215,255 145,215 145,135"
                stroke="currentColor"
                strokeWidth="2"
              />
              <line x1="215" y1="40" x2="215" y2="95" stroke="currentColor" strokeWidth="2" />
              <line x1="335" y1="110" x2="285" y2="135" stroke="currentColor" strokeWidth="2" />
              <line x1="335" y1="250" x2="285" y2="215" stroke="currentColor" strokeWidth="2" />
              <line x1="95" y1="250" x2="145" y2="215" stroke="currentColor" strokeWidth="2" />
              <line x1="95" y1="110" x2="145" y2="135" stroke="currentColor" strokeWidth="2" />

              <circle cx="215" cy="175" r="20" stroke="currentColor" strokeWidth="2" />
              <circle cx="215" cy="175" r="6" fill="currentColor" />
              <path d="M185 175H245" stroke="currentColor" strokeWidth="2" />
              <path d="M215 145V205" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <div className="relative grid min-h-[720px] gap-10 p-8 text-white lg:grid-cols-[0.95fr_1.05fr] lg:items-center xl:p-14">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10"
            >
              <span className="inline-flex items-center gap-3 rounded-full bg-emerald-400/20 px-6 py-3 text-base font-black text-white ring-1 ring-white/15 backdrop-blur-xl">
                <School size={20} />
                {faculty.name}
              </span>

              <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[1.05] md:text-7xl">
                {faculty.name}
              </h1>

              <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-white/90">
                {faculty.description ||
                  "Delivering quality education, research and professional training that prepares our students to make a difference in the world."}
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/academics"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-400 px-8 py-4 text-base font-black text-[#052e24] shadow-xl transition hover:scale-105"
                >
                  <GraduationCap size={21} />
                  Explore Programs
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/staff"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-base font-black text-[#064E3B] shadow-xl transition hover:scale-105"
                >
                  <Users size={21} />
                  Meet Our Staff
                </Link>
              </div>

              <div className="mt-9 grid max-w-[1100px] gap-4 rounded-[1.8rem] border border-white/20 bg-[#063F36]/40 p-5 backdrop-blur-xl sm:grid-cols-4">
                <HeroStat
                  icon={GraduationCap}
                  value={`${facultyPrograms.length || 1}+`}
                  label="Academic Programs"
                  color="bg-emerald-500"
                />
                <HeroStat
                  icon={Users}
                  value={`${facultyStaff.length || 1}+`}
                  label="Expert Lecturers"
                  color="bg-sky-500"
                />
                <HeroStat
                  icon={Award}
                  value="1200+"
                  label="Active Students"
                  color="bg-amber-500"
                />
                <HeroStat
                  icon={ShieldCheck}
                  value="8+"
                  label="Years Excellence"
                  color="bg-violet-500"
                />
              </div>
            </motion.div>

            <div className="relative z-10 hidden h-full lg:block">
              <FloatingCard
                className="right-8 top-14"
                icon={BookOpen}
                title="Academic Programs"
                value={`${facultyPrograms.length || 1}+`}
                desc="Quality Programs"
                color="from-emerald-500 to-teal-500"
              />

              <FloatingCard
                className="right-8 top-[205px]"
                icon={Users}
                title="Expert Lecturers"
                value={`${facultyStaff.length || 1}+`}
                desc="Qualified Staff"
                color="from-sky-500 to-blue-500"
              />

              <FloatingCard
                className="right-8 top-[355px]"
                icon={HeartPulse}
                title="Career Opportunities"
                value="100+"
                desc="Career Paths"
                color="from-violet-500 to-purple-500"
              />
            </div>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {activeFeatures.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group rounded-[2rem] border border-slate-100 bg-white p-7 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-white/10"
            >
              <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${item.color} text-white shadow-xl`}>
                <item.icon size={28} />
              </div>

              <h3 className="mt-5 font-black text-slate-900 dark:text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
                {item.desc}
              </p>

              <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9]" />
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          <div className="rounded-[2.5rem] bg-white p-8 shadow-xl dark:bg-white/10 lg:col-span-2">
            <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
              Faculty Overview
            </h2>

            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
              {faculty.description ||
                "This faculty is designed to prepare students with modern knowledge, practical training, academic discipline, and professional development."}
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <Detail
                title="Vision"
                value={
                  faculty.vision ||
                  "To become a leading academic faculty in education, research, innovation, and community development."
                }
              />

              <Detail
                title="Mission"
                value={
                  faculty.mission ||
                  "To provide quality academic programs that prepare students for professional success and social responsibility."
                }
              />
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-gradient-to-br from-[#065F46] to-[#0EA5E9] p-8 text-white shadow-xl">
            <Briefcase size={40} />

            <h2 className="mt-5 text-2xl font-black">
              Career Opportunities
            </h2>

            <div className="mt-5 space-y-3">
              {(faculty.career_opportunities
                ? faculty.career_opportunities.split(",")
                : [
                    "Professional Specialist",
                    "Project Officer",
                    "Academic Assistant",
                    "Community Development Officer",
                  ]
              ).map((item) => (
                <p
                  key={item}
                  className="rounded-2xl bg-white/15 p-4 font-bold text-white backdrop-blur"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-[2.5rem] bg-white p-8 shadow-xl dark:bg-white/10">
          <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
            Programs Under This Faculty
          </h2>

          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Explore academic programs connected to {faculty.name}.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {facultyPrograms.length > 0 ? (
              facultyPrograms.map((program) => (
                <Link
                  key={program.id}
                  to={`/program/${program.id}`}
                  className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 transition hover:-translate-y-2 hover:border-cyan-300 hover:shadow-2xl dark:border-white/10 dark:bg-white/10"
                >
                  {program.image ? (
                    <img
                      src={img(program.image, "programs")}
                      alt={program.title_en || program.title}
                      className="h-48 w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                      <BookOpen size={55} />
                    </div>
                  )}

                  <div className="p-6">
                    <p className="text-sm font-black text-[#0EA5E9]">
                      {program.duration_en || program.duration || "Program"}
                    </p>

                    <h3 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
                      {program.title_en || program.title}
                    </h3>

                    <div className="mt-5 inline-flex items-center gap-2 font-black text-[#0EA5E9]">
                      View Program
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <p className="col-span-full rounded-2xl bg-slate-50 p-6 font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                No programs connected to this faculty yet.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 rounded-[2.5rem] bg-white p-8 shadow-xl dark:bg-white/10">
          <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
            Faculty Lecturers
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {facultyStaff.length > 0 ? (
              facultyStaff.map((person) => (
                <Link
                  key={person.id}
                  to={`/staff/${person.id}`}
                  className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-white/10"
                >
                  <div className="h-24 w-24 overflow-hidden rounded-3xl bg-slate-100 shadow-lg">
                    {person.image ? (
                      <img
                        src={img(person.image, "staff")}
                        alt={person.full_name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                        <UserRound size={38} />
                      </div>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-black text-slate-900 dark:text-white">
                    {person.full_name}
                  </h3>

                  <p className="mt-1 text-sm font-bold text-[#0EA5E9]">
                    {person.position}
                  </p>

                  {person.email && (
                    <p className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
                      <Mail size={15} />
                      {person.email}
                    </p>
                  )}
                </Link>
              ))
            ) : (
              <p className="col-span-full rounded-2xl bg-slate-50 p-6 font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                No lecturers connected to this faculty yet.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 rounded-[2.8rem] bg-gradient-to-r from-[#065F46] to-[#0EA5E9] p-10 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-black">
            Start Your Journey With {faculty.name}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/85">
            Join Gedo International University and build the knowledge, skills,
            and confidence needed for your future career.
          </p>

          <Link
            to="/admissions"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-black text-[#065F46] shadow-xl transition hover:scale-105"
          >
            Apply Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ icon: Icon, value, label, color }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color} text-white shadow-lg`}>
        <Icon size={25} />
      </div>

      <h3 className="mt-3 text-3xl font-black text-white">{value}</h3>
      <p className="mt-1 text-xs font-bold text-white/75">{label}</p>
    </div>
  );
}

function FloatingCard({ className, icon: Icon, title, value, desc, color }) {
  return (
    <div className={`absolute w-[250px] rounded-[1.8rem] bg-white/95 p-5 text-slate-900 shadow-2xl backdrop-blur-xl ${className}`}>
      <div className="flex items-center gap-4">
        <div className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${color} text-white shadow-xl`}>
          <Icon size={27} />
        </div>

        <div>
          <p className="text-xs font-black text-slate-500">{title}</p>
          <h3 className="text-4xl font-black text-slate-950">{value}</h3>
          <p className="text-sm font-semibold text-slate-500">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function Detail({ title, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-5 dark:bg-white/10">
      <p className="font-black text-[#0EA5E9]">{title}</p>
      <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
        {value}
      </p>
    </div>
  );
}