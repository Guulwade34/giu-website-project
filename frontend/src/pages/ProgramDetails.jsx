import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle,
  Clock,
  GraduationCap,
  Layers3,
  School,
  Wallet,
} from "lucide-react";
import { motion } from "framer-motion";
import api from "../services/api";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

function normalize(text = "") {
  return String(text)
    .toLowerCase()
    .replace("faculty of ", "")
    .replace("faculty-of-", "")
    .replace("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function imageUrl(folder, image) {
  return image ? `${API_URL}/uploads/${folder}/${image}` : "";
}

export default function ProgramDetails() {
  const { id } = useParams();

  const [program, setProgram] = useState(null);
  const [faculties, setFaculties] = useState([]);
  const [relatedPrograms, setRelatedPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProgram() {
      try {
        const [programRes, facultyRes] = await Promise.all([
          api.get("/programs/list.php"),
          fetch(`${API_URL}/faculties/list.php`).then((res) => res.json()),
        ]);

        if (facultyRes.success) {
          setFaculties(facultyRes.data || []);
        }

        if (programRes.data.success) {
          const allPrograms = programRes.data.data || [];

          const found = allPrograms.find(
            (item) =>
              String(item.id) === String(id) || String(item.slug) === String(id)
          );

          setProgram(found || null);

          if (found) {
            const foundFaculty = normalize(found.faculty_en || found.faculty);

            setRelatedPrograms(
              allPrograms
                .filter(
                  (item) =>
                    String(item.id) !== String(found.id) &&
                    normalize(item.faculty_en || item.faculty) === foundFaculty
                )
                .slice(0, 3)
            );
          }
        }
      } catch (err) {
        console.log("PROGRAM DETAILS ERROR:", err);
      } finally {
        setLoading(false);
      }
    }

    loadProgram();
  }, [id]);

  const title = program?.title_en || program?.title || "Untitled Program";
  const facultyName = program?.faculty_en || program?.faculty || "General";
  const facultyKey = normalize(facultyName);

  const faculty = useMemo(() => {
    return (
      faculties.find((item) => {
        const name = normalize(item.name || "");
        const slug = normalize(item.slug || "");

        return name === facultyKey || slug === facultyKey;
      }) || null
    );
  }, [faculties, facultyKey]);

  const facultySlug = faculty?.slug || `faculty-of-${facultyKey}`;

  const facultyImage = imageUrl("faculties", faculty?.image);
  const programImage = imageUrl("programs", program?.image);
  const heroImage = facultyImage || programImage;

  const duration = program?.duration_en || program?.duration || "Not specified";
  const fee = program?.fee_en || program?.fee || "Contact Admissions";
  const overview =
    program?.description_en ||
    program?.description ||
    "This program is designed to provide students with strong academic knowledge, practical skills, and professional development.";

  const courses = [
    "Foundation Courses",
    "Core Specialization Courses",
    "Practical Training",
    "Research Methods",
    "Final Project",
  ];

  const requirements = [
    "Secondary school certificate",
    "Completed admission form",
    "Valid identification documents",
    "Passport-size photo",
  ];

  const careers = [
    "Professional Specialist",
    "Academic Assistant",
    "Project Officer",
    "Community Development Officer",
  ];

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 px-5 pt-40 text-center dark:bg-[#020617]">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-10 font-black text-slate-500 shadow-xl dark:bg-white/10 dark:text-white">
          Loading Program...
        </div>
      </section>
    );
  }

  if (!program) {
    return (
      <section className="min-h-screen bg-slate-50 px-5 pt-40 text-center dark:bg-[#020617]">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-white p-10 shadow-xl dark:bg-white/10">
          <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
            Program Not Found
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

  return (
    <section className="min-h-screen bg-[#F6FAFB] px-5 pb-20 pt-32 dark:bg-[#020617] lg:px-8">
      <div className="mx-auto max-w-[1500px]">
        <Link
          to="/academics"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-black text-[#065F46] shadow-md transition hover:bg-emerald-50 dark:bg-white/10 dark:text-emerald-300"
        >
          <ArrowLeft size={18} />
          Back to Academics
        </Link>

        <div
          className="relative mt-8 min-h-[560px] overflow-hidden rounded-[2.8rem] bg-slate-950 text-white shadow-2xl"
          style={{
            backgroundImage: heroImage ? `url(${heroImage})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#052e28]/95 via-[#064e3b]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          <div className="absolute right-[20%] top-[10%] h-[380px] w-[380px] rounded-full bg-cyan-400/10 blur-[110px]" />

          <div className="relative grid min-h-[560px] gap-10 p-8 md:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
                <School size={17} />
                {facultyName}
              </span>

              <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
                {title}
              </h1>

              <p className="mt-5 max-w-3xl leading-8 text-white/90">
                {overview}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/admissions"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-black text-[#065F46] shadow-xl transition hover:scale-105"
                >
                  Apply Now
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to={`/faculty/${facultySlug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 font-black text-white backdrop-blur transition hover:bg-white/20"
                >
                  View Faculty
                  <School size={18} />
                </Link>
              </div>

              <div className="mt-9 grid max-w-4xl gap-4 sm:grid-cols-4">
                <HeroMini icon={Clock} title="Duration" value={duration} />
                <HeroMini icon={Wallet} title="Fees" value={fee} />
                <HeroMini icon={BookOpen} title="Credits" value="Program Based" />
                <HeroMini icon={GraduationCap} title="Mode" value="Full-time" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:block"
            >
              <div className="rounded-[2.5rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
                <Layers3 className="text-emerald-300" size={44} />
                <h3 className="mt-5 text-3xl font-black">
                  Professional Academic Pathway
                </h3>
                <p className="mt-4 leading-8 text-white/80">
                  Study a structured program designed with practical skills,
                  academic knowledge, and professional development.
                </p>

                <div className="mt-6 space-y-3">
                  {courses.slice(0, 3).map((item) => (
                    <p
                      key={item}
                      className="rounded-2xl bg-white/10 p-4 font-bold text-white/90"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="rounded-[2rem] bg-white p-8 shadow-lg dark:bg-white/10 lg:col-span-2">
            <h2 className="text-2xl font-black text-[#065F46] dark:text-white">
              Program Overview
            </h2>

            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
              {overview}
            </p>

            <h3 className="mt-8 text-xl font-black text-slate-900 dark:text-white">
              Core Learning Areas
            </h3>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {courses.map((course) => (
                <div
                  key={course}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 font-bold text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-300"
                >
                  {course}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <Card title="Admission Requirements" items={requirements} />
            <Card title="Career Opportunities" items={careers} />
          </div>
        </div>

        {relatedPrograms.length > 0 && (
          <div className="mt-10 rounded-[2rem] bg-white p-8 shadow-lg dark:bg-white/10">
            <h2 className="text-2xl font-black text-[#065F46] dark:text-white">
              Related Programs
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {relatedPrograms.map((item) => (
                <Link
                  key={item.id}
                  to={`/program/${item.id}`}
                  className="rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10"
                >
                  <p className="text-sm font-black text-[#0EA5E9]">
                    {item.faculty_en || item.faculty}
                  </p>

                  <h3 className="mt-2 font-black text-slate-900 dark:text-white">
                    {item.title_en || item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 rounded-[2rem] bg-white p-8 text-center shadow-lg dark:bg-white/10">
          <Briefcase className="mx-auto text-[#0EA5E9]" size={34} />

          <h2 className="mt-4 text-2xl font-black text-[#065F46] dark:text-white">
            Ready to Join This Program?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
            Start your academic journey with Gedo International University and
            build the skills needed for your future career.
          </p>

          <Link
            to="/admissions"
            className="mt-6 inline-block rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-8 py-4 font-black text-white shadow-lg transition hover:scale-105"
          >
            Apply for Admission
          </Link>
        </div>
      </div>
    </section>
  );
}

function HeroMini({ icon: Icon, title, value }) {
  return (
    <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
      <Icon className="text-emerald-300" size={24} />
      <p className="mt-3 text-xs font-bold text-white/60">{title}</p>
      <h3 className="mt-1 text-sm font-black text-white">{value}</h3>
    </div>
  );
}

function Card({ title, items }) {
  return (
    <div className="rounded-[2rem] bg-white p-7 shadow-lg dark:bg-white/10">
      <h3 className="text-xl font-black text-[#065F46] dark:text-white">
        {title}
      </h3>

      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <p key={item} className="flex gap-3 text-slate-600 dark:text-slate-300">
            <CheckCircle className="mt-1 shrink-0 text-[#0EA5E9]" size={18} />
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}