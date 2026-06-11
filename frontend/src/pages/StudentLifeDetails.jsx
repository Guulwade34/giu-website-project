import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  Loader2,
  Star,
  Users,
} from "lucide-react";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function StudentLifeDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadItem() {
      try {
        const res = await fetch(`${API_URL}/student-life/get-one.php?id=${id}`);
        const data = await res.json();

        if (data.success) setItem(data.data);
      } catch (err) {
        console.log("STUDENT LIFE DETAILS ERROR:", err);
      } finally {
        setLoading(false);
      }
    }

    loadItem();
  }, [id]);

  if (loading) {
    return (
      <section className="grid min-h-screen place-items-center bg-slate-50 pt-24">
        <Loader2 className="animate-spin text-[#0CACEF]" size={44} />
      </section>
    );
  }

  if (!item) {
    return (
      <section className="grid min-h-screen place-items-center bg-slate-50 pt-24">
        <div className="rounded-[2rem] bg-white p-10 text-center shadow-xl">
          <h1 className="text-3xl font-black">Student Life Item Not Found</h1>
          <Link
            to="/student-life"
            className="mt-6 inline-flex rounded-full bg-[#065F46] px-7 py-4 font-black text-white"
          >
            Back to Student Life
          </Link>
        </div>
      </section>
    );
  }

  const imageUrl = item.image
    ? `${API_URL}/uploads/student-life/${item.image}`
    : null;

  const objectives = String(
    item.objectives ||
      "Develop leadership skills\nBuild teamwork and confidence\nEncourage creativity and innovation\nSupport academic and personal growth"
  )
    .split("\n")
    .filter(Boolean);

  const benefits = String(
    item.benefits ||
      "Networking opportunities\nPractical experience\nCertificates and recognition\nMentorship and guidance"
  )
    .split("\n")
    .filter(Boolean);

  const activities = String(
    item.activities ||
      "Workshops\nSeminars\nCompetitions\nCommunity events\nTraining programs"
  )
    .split("\n")
    .filter(Boolean);

  return (
    <section className="min-h-screen bg-[#F6FAFB] pt-24 dark:bg-[#020617]">
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#052E2B] via-[#065F46] to-[#0CACEF]" />
        <div className="absolute -left-24 top-20 h-96 w-96 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-cyan-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <Link
            to="/student-life"
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 font-black backdrop-blur transition hover:bg-white/25"
          >
            <ArrowLeft size={18} />
            Back to Student Life
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_520px] lg:items-center">
            <div>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
                  {item.category}
                </span>

                {Number(item.featured) === 1 && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-sm font-black">
                    <Star size={16} />
                    Featured
                  </span>
                )}
              </div>

              <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                {item.title}
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">
                {item.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <Meta icon={<Users />} label="Members" value={item.members} />
                <Meta icon={<Award />} label="Category" value={item.category} />
                <Meta icon={<Calendar />} label="Created" value={item.created_at} />
              </div>
            </div>

            <div className="overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={item.title}
                  className="h-[520px] w-full rounded-[2rem] object-cover"
                />
              ) : (
                <div className="flex h-[520px] items-center justify-center rounded-[2rem] bg-white/10">
                  <Users size={90} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <main className="space-y-8">
            <Section title="Overview">
              {item.content || item.description || "No content provided."}
            </Section>

            <Section title="Objectives">
              <List items={objectives} />
            </Section>

            <Section title="Activities">
              <List items={activities} />
            </Section>

            <Section title="Benefits for Students">
              <List items={benefits} />
            </Section>
          </main>

          <aside className="space-y-6">
            <div className="rounded-[2rem] bg-white p-7 shadow-xl dark:bg-slate-900">
              <h3 className="text-2xl font-black text-[#065F46] dark:text-white">
                Quick Information
              </h3>

              <div className="mt-6 space-y-4">
                <Info label="Category" value={item.category} />
                <Info label="Members / Count" value={item.members} />
                <Info label="Status" value={item.status} />
                <Info label="Featured" value={Number(item.featured) === 1 ? "Yes" : "No"} />
              </div>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-[#065F46] to-[#0CACEF] p-7 text-white shadow-xl">
              <h3 className="text-2xl font-black">Join GIU Community</h3>
              <p className="mt-3 leading-7 text-white/85">
                Be part of a vibrant student experience through leadership,
                sports, clubs, innovation, and service.
              </p>

              <Link
                to="/admissions"
                className="mt-6 inline-flex rounded-full bg-white px-7 py-4 font-black text-[#065F46]"
              >
                Apply Now
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Section({ title, children }) {
  return (
    <div className="rounded-[2.4rem] bg-white p-8 shadow-xl dark:bg-slate-900">
      <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
        {title}
      </h2>
      <div className="mt-6 whitespace-pre-line text-lg leading-9 text-slate-600 dark:text-slate-300">
        {children}
      </div>
    </div>
  );
}

function List({ items }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item, index) => (
        <div key={index} className="flex gap-3 rounded-2xl bg-slate-50 p-4">
          <CheckCircle2 className="shrink-0 text-[#0CACEF]" size={22} />
          <span className="font-bold text-slate-700">{item}</span>
        </div>
      ))}
    </div>
  );
}

function Meta({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-xl">
      <div className="text-white/90">{icon}</div>
      <p className="mt-3 text-xs font-black uppercase tracking-wider text-white/60">
        {label}
      </p>
      <p className="mt-1 text-sm font-black text-white">
        {value || "Not specified"}
      </p>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
      <p className="text-xs font-black uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <p className="mt-1 font-black text-slate-800 dark:text-white">
        {value || "Not specified"}
      </p>
    </div>
  );
}