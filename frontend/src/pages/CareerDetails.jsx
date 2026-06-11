import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Send,
  Star,
  UploadCloud,
} from "lucide-react";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyApplication = {
  full_name: "",
  email: "",
  phone: "",
  faculty: "",
  program: "",
  cover_letter: "",
  cv_file: null,
};

export default function CareerDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [application, setApplication] = useState(emptyApplication);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadItem() {
      try {
        const res = await fetch(`${API_URL}/careers/get-one.php?id=${id}`);
        const data = await res.json();

        if (data.success) setItem(data.data);
      } catch (err) {
        console.log("CAREER DETAILS ERROR:", err);
      } finally {
        setLoading(false);
      }
    }

    loadItem();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "cv_file") {
      setApplication({ ...application, cv_file: files?.[0] || null });
      return;
    }

    setApplication({ ...application, [name]: value });
  };

  const submitApplication = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("service_id", id);

      Object.entries(application).forEach(([key, value]) => {
        if (key !== "cv_file") {
          formData.append(key, value ?? "");
        }
      });

      if (application.cv_file) {
        formData.append("cv_file", application.cv_file);
      }

      const res = await fetch(`${API_URL}/careers/apply.php`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        alert("Application submitted successfully");
        setApplication(emptyApplication);
      } else {
        alert(data.message || "Failed to submit application");
      }
    } catch (err) {
      alert(err.message || "Failed to submit application");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="grid min-h-screen place-items-center bg-slate-50 pt-24 dark:bg-[#020617]">
        <Loader2 className="animate-spin text-[#0CACEF]" size={44} />
      </section>
    );
  }

  if (!item) {
    return (
      <section className="grid min-h-screen place-items-center bg-slate-50 pt-24 dark:bg-[#020617]">
        <div className="rounded-[2rem] bg-white p-10 text-center shadow-xl dark:bg-slate-900">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">
            Career Service Not Found
          </h1>

          <Link
            to="/careers"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-7 py-4 font-black text-white"
          >
            <ArrowLeft size={18} />
            Back to Careers
          </Link>
        </div>
      </section>
    );
  }

  const imageUrl = item.image
    ? `${API_URL}/uploads/careers/${item.image}`
    : null;

  const activities = String(
    item.activities ||
      "Career workshops\nEmployer talks\nProfessional development sessions\nStudent career guidance"
  )
    .split("\n")
    .filter(Boolean);

  const benefits = String(
    item.benefits ||
      "Career readiness\nProfessional networking\nInternship opportunities\nMentorship and guidance"
  )
    .split("\n")
    .filter(Boolean);

  return (
    <section className="min-h-screen bg-[#F6FAFB] pt-24 dark:bg-[#020617]">
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#052E2B] via-[#065F46] to-[#0CACEF]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 font-black backdrop-blur transition hover:bg-white/25"
          >
            <ArrowLeft size={18} />
            Back to Careers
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
                <Meta
                  icon={<BriefcaseBusiness />}
                  label="Category"
                  value={item.category}
                />
                <Meta
                  icon={<GraduationCap />}
                  label="Status"
                  value={item.status}
                />
                <Meta
                  icon={<Calendar />}
                  label="Created"
                  value={item.created_at}
                />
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
                  <BriefcaseBusiness size={90} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <main className="space-y-8">
            <Section title="Career Service Overview">
              {item.content || item.description || "No content provided."}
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
                Apply for this Service
              </h3>

              <form onSubmit={submitApplication} className="mt-6 space-y-4">
                <Input
                  name="full_name"
                  value={application.full_name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                />

                <Input
                  name="email"
                  type="email"
                  value={application.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />

                <Input
                  name="phone"
                  value={application.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                />

                <Input
                  name="faculty"
                  value={application.faculty}
                  onChange={handleChange}
                  placeholder="Faculty"
                />

                <Input
                  name="program"
                  value={application.program}
                  onChange={handleChange}
                  placeholder="Program"
                />

                <textarea
                  name="cover_letter"
                  value={application.cover_letter}
                  onChange={handleChange}
                  placeholder="Cover Letter / Message"
                  className="h-32 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />

                <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50 px-5 py-4 font-black text-[#075985] dark:border-cyan-900 dark:bg-cyan-500/10 dark:text-cyan-300">
                  <UploadCloud size={22} />
                  {application.cv_file ? application.cv_file.name : "Upload CV"}
                  <input
                    type="file"
                    name="cv_file"
                    onChange={handleChange}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                  />
                </label>

                <button
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-6 py-4 font-black text-white shadow-lg disabled:opacity-60"
                >
                  {submitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send size={18} />
                      Submit Application
                    </>
                  )}
                </button>
              </form>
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
        <div
          key={index}
          className="flex gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"
        >
          <CheckCircle2 className="shrink-0 text-[#0CACEF]" size={22} />
          <span className="font-bold text-slate-700 dark:text-slate-300">
            {item}
          </span>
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

function Input(props) {
  return (
    <input
      {...props}
      className="w-full rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    />
  );
}