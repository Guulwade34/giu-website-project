import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Download,
  GraduationCap,
  Mail,
  Phone,
  UserRound,
  Video,
} from "lucide-react";

import { useEffect, useState } from "react";
import BookingForm from "../components/BookingForm";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

function imageUrl(image) {
  return image
    ? `${API}/uploads/staff/${image}`
    : "";
}

export default function StaffProfile() {
  const { id } = useParams();

  const [lecturer, setLecturer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/staff/list.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const found = (data.data || []).find(
            (item) => String(item.id) === String(id)
          );

          setLecturer(found || null);
        }
      })
      .catch((err) => {
        console.log("PROFILE ERROR:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 pt-40 dark:bg-[#020617]">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <div className="rounded-[2rem] bg-white p-10 font-black shadow-xl dark:bg-white/10 dark:text-white">
            Loading Lecturer Profile...
          </div>
        </div>
      </section>
    );
  }

  if (!lecturer) {
    return (
      <section className="min-h-screen bg-slate-50 pt-40 dark:bg-[#020617]">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <div className="rounded-[2rem] bg-white p-10 font-black shadow-xl dark:bg-white/10 dark:text-white">
            Lecturer not found.
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 pb-24 pt-36 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* BACK */}
        <Link
          to="/staff"
          className="inline-flex items-center gap-2 font-black text-[#065F46] dark:text-emerald-300"
        >
          <ArrowLeft size={18} />
          Back to Staff
        </Link>

        {/* HERO */}
        <div className="mt-8 overflow-hidden rounded-[3rem] bg-slate-950 text-white shadow-2xl">
          <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#065F46]/90 to-[#0EA5E9]/80" />

            {/* IMAGE */}
            <div className="relative flex items-center justify-center">
              <div className="h-64 w-64 overflow-hidden rounded-full border-4 border-white/20 shadow-2xl">

                {lecturer.image ? (
                  <img
                    src={imageUrl(lecturer.image)}
                    alt={lecturer.full_name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                    <UserRound size={100} />
                  </div>
                )}

              </div>
            </div>

            {/* INFO */}
            <div className="relative">
              <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
                {lecturer.department || "GIU Staff"}
              </span>

              <h1 className="mt-6 text-4xl font-black md:text-6xl">
                {lecturer.full_name}
              </h1>

              <p className="mt-4 text-xl font-bold text-emerald-300">
                {lecturer.position}
              </p>

              <p className="mt-5 text-white/85">
                {lecturer.bio || "GIU academic staff member."}
              </p>

              {/* STATS */}
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <Mini
                  label="Qualification"
                  value={lecturer.qualification || "N/A"}
                />

                <Mini
                  label="Department"
                  value={lecturer.department || "GIU"}
                />

                <Mini
                  label="Status"
                  value={lecturer.status || "active"}
                />
              </div>

              {/* ACTIONS */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <a
                  href={`mailto:${lecturer.email || ""}`}
                  className="rounded-full bg-white px-7 py-4 text-center font-black text-[#065F46] shadow-xl transition hover:scale-105"
                >
                  Contact Lecturer
                </a>

                <button className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 font-black text-white">
                  <Download size={18} />
                  Download CV
                </button>

              </div>
            </div>
          </div>
        </div>

        {/* VIDEO */}
        {lecturer.video && (
          <div className="mt-10">
            <Panel title="Video Introduction" icon={Video}>
              <video
                src={`${API}/uploads/staff/${lecturer.video}`}
                controls
                className="h-[420px] w-full rounded-xl bg-black object-contain"
              />
            </Panel>
          </div>
        )}

        {/* COURSES */}
        <div className="mt-10">
          <Panel title="Professional Information" icon={BookOpen}>

            <div className="grid gap-4 md:grid-cols-2">

              <Detail
                icon={GraduationCap}
                label="Qualification"
                value={lecturer.qualification || "Not specified"}
              />

              <Detail
                icon={Briefcase}
                label="Department"
                value={lecturer.department || "GIU"}
              />

              <Detail
                icon={Mail}
                label="Email"
                value={lecturer.email || "N/A"}
              />

              <Detail
                icon={Phone}
                label="Phone"
                value={lecturer.phone || "N/A"}
              />

            </div>

          </Panel>
        </div>

        {/* BIO */}
        <div className="mt-10">
          <Panel title="Biography" icon={BookOpen}>
            <p className="leading-8 text-slate-600 dark:text-slate-300">
              {lecturer.bio || "No biography available."}
            </p>
          </Panel>
        </div>

        {/* BOOKING */}
        <div className="mt-12">
          <BookingForm lecturer={lecturer} />
        </div>

      </div>
    </section>
  );
}

/* COMPONENTS */

function Mini({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur">
      <p className="text-xs text-white/60">{label}</p>
      <p className="font-black text-white">{value}</p>
    </div>
  );
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-5 dark:bg-white/10">
      <Icon className="text-[#0EA5E9]" size={24} />

      <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
        {label}
      </p>

      <p className="font-black text-[#065F46] dark:text-emerald-300">
        {value}
      </p>
    </div>
  );
}

function Panel({ title, icon: Icon, children }) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-white/10">

      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
          <Icon size={22} />
        </div>

        <h2 className="text-2xl font-black text-[#065F46] dark:text-white">
          {title}
        </h2>
      </div>

      <div className="mt-6">
        {children}
      </div>

    </div>
  );
}