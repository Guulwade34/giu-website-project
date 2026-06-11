import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  TicketCheck,
  User,
  X,
} from "lucide-react";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [relatedEvents, setRelatedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openRegister, setOpenRegister] = useState(false);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        setLoading(true);

        const res = await axios.get(`${API}/events/list.php?status=published`);

        if (res.data?.success) {
          const allEvents = res.data.data || [];

          const found = allEvents.find(
            (item) => item.slug === id || String(item.id) === String(id)
          );

          setEvent(found || null);

          setRelatedEvents(
            allEvents
              .filter((item) => String(item.id) !== String(found?.id))
              .slice(0, 3)
          );
        }
      } catch (error) {
        console.log("EVENT DETAILS ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id]);

  const registrationOpen = useMemo(() => {
    return Number(event?.registration_open) === 1;
  }, [event]);

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 pb-24 pt-36 dark:bg-[#020617]">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <div className="mx-auto h-20 w-20 animate-spin rounded-full border-4 border-cyan-200 border-t-[#0EA5E9]" />
          <h2 className="mt-6 text-3xl font-black text-[#065F46] dark:text-white">
            Loading event...
          </h2>
        </div>
      </section>
    );
  }

  if (!event) {
    return (
      <section className="min-h-screen bg-slate-50 pb-24 pt-36 dark:bg-[#020617]">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="text-4xl font-black text-[#065F46] dark:text-white">
            Event not found
          </h2>

          <Link
            to="/events"
            className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white"
          >
            Back to Events
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 font-black text-[#065F46] dark:text-emerald-300"
        >
          <ArrowLeft size={18} />
          Back to Events
        </Link>

        <div className="mt-6 overflow-hidden rounded-[3rem] bg-white shadow-2xl dark:bg-white/10">
          <div className="relative h-[520px] bg-slate-950">
            <img
              src={
                event.image
                  ? `${API}/uploads/events/${event.image}`
                  : "/giu-campus.jpeg"
              }
              alt={event.title}
              className="h-full w-full object-cover opacity-85"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="inline-flex rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
                {event.category || "GIU Event"}
              </span>

              <h1 className="mt-5 max-w-5xl text-4xl font-black leading-tight md:text-6xl">
                {event.title}
              </h1>

              <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">
                {event.excerpt || event.description}
              </p>
            </div>
          </div>

          <div className="grid gap-8 p-8 lg:grid-cols-[1fr_0.38fr]">
            <div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <InfoCard icon={CalendarDays} label="Event Date" value={event.event_date || "Date not set"} />
                <InfoCard icon={Clock} label="Event Time" value={event.event_time || "Time not set"} />
                <InfoCard icon={MapPin} label="Location" value={event.location || "GIU Campus"} />
                <InfoCard icon={TicketCheck} label="Registration" value={registrationOpen ? "Open" : "Closed"} />
              </div>

              <div className="mt-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-7 dark:border-white/10 dark:bg-white/10">
                <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
                  About This Event
                </h2>

                <p className="mt-5 whitespace-pre-line leading-8 text-slate-700 dark:text-slate-300">
                  {event.description || event.excerpt}
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-slate-950">
              <h3 className="text-2xl font-black text-[#065F46] dark:text-white">
                Event Registration
              </h3>

              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                Register to attend this event and receive confirmation from GIU.
              </p>

              <div
                className={`mt-6 rounded-2xl p-4 font-black ${
                  registrationOpen
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"
                    : "bg-red-50 text-red-700 dark:bg-red-400/10 dark:text-red-300"
                }`}
              >
                {registrationOpen
                  ? "Registration is currently open."
                  : "Registration is currently closed."}
              </div>

              {registrationOpen ? (
                <button
                  type="button"
                  onClick={() => setOpenRegister(true)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white shadow-lg transition hover:scale-105"
                >
                  Register Now
                  <Send size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-6 w-full cursor-not-allowed rounded-full bg-slate-400 px-7 py-4 font-black text-white"
                >
                  Registration Closed
                </button>
              )}

              <Link
                to="/contact"
                className="mt-4 flex w-full items-center justify-center rounded-full border border-slate-300 px-7 py-4 font-black text-[#065F46] dark:border-white/10 dark:text-white"
              >
                Contact GIU
              </Link>
            </div>
          </div>
        </div>

        {relatedEvents.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
              Related Events
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedEvents.map((item) => (
                <Link
                  key={item.id}
                  to={`/events/${item.slug || item.id}`}
                  className="group overflow-hidden rounded-[2rem] bg-white shadow-xl transition hover:-translate-y-2 dark:bg-white/10"
                >
                  <img
                    src={
                      item.image
                        ? `${API}/uploads/events/${item.image}`
                        : "/giu-campus.jpeg"
                    }
                    alt={item.title}
                    className="h-48 w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="p-5">
                    <p className="text-xs font-black uppercase tracking-wide text-[#0EA5E9]">
                      {item.category || "GIU Event"}
                    </p>

                    <h3 className="mt-2 line-clamp-2 text-xl font-black text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-300">
                      <CalendarDays size={15} />
                      {item.event_date || "Date not set"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {openRegister && (
        <RegistrationModal
          event={event}
          onClose={() => setOpenRegister(false)}
        />
      )}
    </section>
  );
}

function RegistrationModal({ event, onClose }) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submitRegistration = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        event_id: event.id,
        full_name: form.full_name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      };

      const res = await fetch(`${API}/events/register.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      const data = JSON.parse(text);

      if (data.success) {
        setSubmitted(true);

        setForm({
          full_name: "",
          email: "",
          phone: "",
          message: "",
        });

        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 1800);
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.log("REGISTER ERROR:", error);
      alert("Failed to register for event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white p-8 shadow-2xl dark:bg-slate-950">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full bg-slate-100 p-3 text-slate-700 dark:bg-white/10 dark:text-white"
        >
          <X size={20} />
        </button>

        <h2 className="text-3xl font-black text-[#065F46] dark:text-white">
          Event Registration
        </h2>

        <p className="mt-3 font-semibold text-slate-600 dark:text-slate-300">
          Register for{" "}
          <span className="font-black text-[#0EA5E9]">{event.title}</span>
        </p>

        {submitted && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
            <CheckCircle size={20} />
            Registration submitted successfully.
          </div>
        )}

        <form onSubmit={submitRegistration} className="mt-7 space-y-4">
          <Input
            icon={User}
            placeholder="Full Name"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          />

          <Input
            icon={Mail}
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <Input
            icon={Phone}
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <textarea
            placeholder="Message / Notes"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="h-28 w-full resize-none rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 outline-none dark:border-white/10 dark:bg-white/10 dark:text-white"
          />

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] py-4 font-black text-white shadow-lg transition hover:scale-105 disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Submitting...
              </>
            ) : (
              <>
                <Send size={18} />
                Submit Registration
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/10">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
        <Icon size={22} />
      </div>

      <p className="mt-4 text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>

      <p className="mt-1 font-black text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}

function Input({ icon: Icon, type = "text", placeholder, value, onChange }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-white/10">
      <Icon className="text-[#0EA5E9]" size={20} />

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
      />
    </div>
  );
}