import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Clock,
  MessageCircle,
  Globe,
  CheckCircle,
  ArrowRight,
  Building2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import axios from "axios";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function Contact({ settings }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const siteName =
    settings?.site_name ||
    settings?.website_name ||
    "Gedo International University";

  const tagline =
    settings?.tagline ||
    settings?.hero_description ||
    "Empowering future leaders through quality education.";

  const phone =
    settings?.phone ||
    "+252 61 0000000";

  const email =
    settings?.email ||
    "info@giu.edu.so";

  const whatsapp =
    settings?.whatsapp ||
    "252610000000";

  const address =
    settings?.address ||
    "Gedo, Somalia";

  const officeHours =
    settings?.office_hours ||
    "Sat - Thu: 8:00 AM - 4:00 PM";

  const mapUrl =
  settings?.map_url ||
  "https://maps.google.com/maps?q=Gedo%20International%20University%20Beled%20Xaawo&t=&z=16&ie=UTF8&iwloc=&output=embed";
  const contactCards = [
    {
      title: "Phone",
      value: phone,
      icon: Phone,
      color: "from-emerald-500 to-cyan-500",
    },
    {
      title: "Email",
      value: email,
      icon: Mail,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Location",
      value: address,
      icon: MapPin,
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Office Hours",
      value: officeHours,
      icon: Clock,
      color: "from-purple-500 to-pink-500",
    },
  ];

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setSent(false);

      const res = await axios.post(
        `${API}/contact/create.php`,
        form,
        {
          withCredentials: true,
        }
      );

      if (res.data?.success) {
        setSent(true);

        setForm({
          full_name: "",
          email: "",
          phone: "",
          subject: "General Inquiry",
          message: "",
        });

        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to send message"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen overflow-hidden bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* HERO */}
        <div className="relative overflow-hidden rounded-[3rem] bg-slate-950 p-8 text-white shadow-2xl md:p-16">
          <div className="absolute inset-0 bg-gradient-to-br from-[#065F46]/90 via-slate-950 to-[#0EA5E9]/80" />

          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

          <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.7fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm font-black backdrop-blur">
                <Sparkles size={16} />
                Contact {siteName}
              </span>

              <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                Let’s Connect With
                <span className="block bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  {siteName}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
                {tagline}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-lg transition hover:scale-105"
                >
                  Contact Support
                  <ArrowRight size={18} />
                </a>

                <a
                  href={`https://wa.me/${whatsapp.replace(/\s+/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 font-black text-white backdrop-blur transition hover:bg-white/20"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="grid gap-5">
              <GlassStat
                icon={Building2}
                value="10+"
                label="Academic Programs"
              />

              <GlassStat
                icon={ShieldCheck}
                value="24/7"
                label="Student Support"
              />

              <GlassStat
                icon={MessageCircle}
                value="Fast"
                label="Response Time"
              />
            </div>
          </div>
        </div>

        {/* CONTACT CARDS */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-white/10"
              >
                <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-[0.08]`}
                  />
                </div>

                <div
                  className={`relative flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${item.color} text-white shadow-xl`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="relative mt-6 text-xl font-black text-slate-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="relative mt-2 font-semibold leading-7 text-slate-600 dark:text-slate-300">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* FORM */}
          <div className="relative overflow-hidden rounded-[2.8rem] border border-slate-200 bg-white p-8 shadow-2xl dark:border-white/10 dark:bg-white/10">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-200/20 blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-4xl font-black text-[#065F46] dark:text-white">
                Send a Message
              </h2>

              <p className="mt-3 leading-8 text-slate-600 dark:text-slate-300">
                Fill out the form below and our support team will contact you as
                soon as possible.
              </p>

              {sent && (
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 font-bold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <CheckCircle size={22} />
                  Your message has been sent successfully.
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >
                <PremiumInput
                  placeholder="Full Name"
                  value={form.full_name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      full_name: e.target.value,
                    })
                  }
                />

                <PremiumInput
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                />

                <PremiumInput
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value,
                    })
                  }
                />

                <select
                  value={form.subject}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      subject: e.target.value,
                    })
                  }
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5 font-bold text-slate-900 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
                >
                  <option>General Inquiry</option>
                  <option>Admissions</option>
                  <option>Academics</option>
                  <option>Events</option>
                  <option>Support</option>
                </select>

                <textarea
                  required
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      message: e.target.value,
                    })
                  }
                  className="h-40 w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5 text-slate-900 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
                />

                <button
                  disabled={loading}
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-5 font-black text-white shadow-2xl shadow-cyan-500/20 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={19} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* MAP + SOCIAL */}
          <div className="space-y-8">
            <div className="overflow-hidden rounded-[2.8rem] border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/10 dark:bg-white/10">
              <iframe
                title="GIU Location Map"
                src={mapUrl}
                className="h-[500px] w-full rounded-[2.2rem] border-0"
                loading="lazy"
              />
            </div>

            <div className="relative overflow-hidden rounded-[2.8rem] bg-slate-950 p-8 text-white shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[#065F46]/80 via-slate-950 to-[#0EA5E9]/60" />

              <div className="relative z-10">
                <h3 className="text-3xl font-black">
                  Connect With {siteName}
                </h3>

                <p className="mt-4 leading-7 text-slate-300">
                  Follow university updates, admissions notices, campus events,
                  and student activities.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                 {settings?.facebook && (
  <SocialButton
    href={settings.facebook}
    icon={Globe}
    label="Facebook"
    external
  />
)}

{settings?.instagram && (
  <SocialButton
    href={settings.instagram}
    icon={Globe}
    label="Instagram"
    external
  />
)}

{settings?.twitter && (
  <SocialButton
    href={settings.twitter}
    icon={Globe}
    label="Twitter"
    external
  />
)}

{settings?.linkedin && (
  <SocialButton
    href={settings.linkedin}
    icon={Globe}
    label="LinkedIn"
    external
  />
)}

{settings?.youtube && (
  <SocialButton
    href={settings.youtube}
    icon={Globe}
    label="YouTube"
    external
  />
)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GlassStat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
          <Icon size={28} />
        </div>

        <div>
          <h3 className="text-3xl font-black">
            {value}
          </h3>

          <p className="font-semibold text-white/70">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}

function PremiumInput({
  type = "text",
  placeholder,
  value,
  onChange,
}) {
  return (
    <input
      required
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5 text-slate-900 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
    />
  );
}

function SocialButton({
  href,
  icon: Icon,
  label,
  external = false,
}) {
  return (
    <a
      href={href}
      {...(external
        ? {
            target: "_blank",
            rel: "noreferrer",
          }
        : {})}
      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-4 font-bold backdrop-blur transition hover:bg-white/20"
    >
      <Icon size={18} />
      {label}
    </a>
  );
}