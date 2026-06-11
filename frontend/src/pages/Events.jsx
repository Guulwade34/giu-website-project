import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Clock,
  MapPin,
  Search,
  TicketCheck,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadEvents = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/events/list.php?status=published`);

      if (res.data?.success) {
        setEvents(res.data.data || []);
      }
    } catch (error) {
      console.log("PUBLIC EVENTS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((item) =>
      `${item.title || ""} ${item.category || ""} ${item.location || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [events, search]);

  const featured = filteredEvents.find((e) => Number(e.featured) === 1);
  const normalEvents = filteredEvents.filter(
    (e) => String(e.id) !== String(featured?.id)
  );

  return (
    <section className="min-h-screen bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[3rem] bg-slate-950 p-8 text-white shadow-2xl md:p-14">
          <div className="absolute inset-0 bg-gradient-to-br from-[#065F46]/90 via-slate-950 to-[#0EA5E9]/80" />
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm font-black backdrop-blur">
                <TicketCheck size={16} />
                GIU Events
              </span>

              <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                University Events
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">
                Explore GIU seminars, workshops, conferences, open days,
                academic events and campus activities.
              </p>
            </div>

            <div className="relative w-full lg:w-[380px]">
              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                className="w-full rounded-full border border-white/10 bg-white/10 py-4 pl-14 pr-5 font-semibold text-white outline-none backdrop-blur placeholder:text-white/60 focus:ring-4 focus:ring-cyan-300/20"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-[420px] animate-pulse rounded-[2rem] bg-white shadow-xl dark:bg-white/10"
              />
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="mt-16 rounded-[2rem] bg-white p-14 text-center shadow-xl dark:bg-white/10">
            <CalendarDays className="mx-auto text-[#0EA5E9]" size={54} />
            <h2 className="mt-5 text-3xl font-black text-[#065F46] dark:text-white">
              No Events Available
            </h2>
            <p className="mt-3 font-semibold text-slate-500 dark:text-slate-300">
              Published events from admin panel will appear here.
            </p>
          </div>
        ) : (
          <>
            {featured && (
              <div className="mt-12 overflow-hidden rounded-[3rem] bg-white shadow-2xl dark:bg-white/10">
                <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="relative min-h-[420px] bg-slate-900">
                    <img
                     src={
  featured.image
    ? `${API}/uploads/events/${featured.image}`
    : "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop"
}
                      alt={featured.title}
                      className="absolute inset-0 h-full w-full object-cover opacity-90"
                    />

                    <div className="absolute left-6 top-6 rounded-full bg-red-500 px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
                      Featured Event
                    </div>
                  </div>

                  <div className="p-8 md:p-12">
                    <p className="text-sm font-black uppercase tracking-[0.3em] text-[#0EA5E9]">
                      {featured.category || "GIU Event"}
                    </p>

                    <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white md:text-5xl">
                      {featured.title}
                    </h2>

                    <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
                      {featured.excerpt || featured.description}
                    </p>

                    <div className="mt-7 grid gap-4 text-sm font-bold text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                      <Info
                        icon={CalendarDays}
                        value={featured.event_date || "Date not set"}
                      />
                      <Info
                        icon={Clock}
                        value={featured.event_time || "Time not set"}
                      />
                      <Info
                        icon={MapPin}
                        value={featured.location || "GIU Campus"}
                      />
                      <Info
                        icon={TicketCheck}
                        value={
                          Number(featured.registration_open) === 1
                            ? "Registration Open"
                            : "Registration Closed"
                        }
                      />
                    </div>

                    <Link
                      to={`/events/${featured.slug || featured.id}`}
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white shadow-lg transition hover:scale-105"
                    >
                      View Event Details
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {normalEvents.map((event) => (
                <Link
                  key={event.id}
                  to={`/events/${event.slug || event.id}`}
                  className="group overflow-hidden rounded-[2rem] bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl dark:bg-white/10"
                >
                  <div className="relative h-64 overflow-hidden bg-slate-900">
                    <img
                     src={
  event.image
    ? `${API}/uploads/events/${event.image}`
    : "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop"
}
                      alt={event.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div
                      className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-black uppercase tracking-wide text-white ${
                        Number(event.registration_open) === 1
                          ? "bg-emerald-600"
                          : "bg-slate-700"
                      }`}
                    >
                      {Number(event.registration_open) === 1
                        ? "Registration Open"
                        : "Closed"}
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-black uppercase tracking-wide text-[#0EA5E9]">
                      {event.category || "GIU Event"}
                    </p>

                    <h3 className="mt-3 line-clamp-2 text-2xl font-black text-slate-900 transition group-hover:text-[#0EA5E9] dark:text-white">
                      {event.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                      {event.excerpt || event.description}
                    </p>

                    <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm font-bold text-slate-500 dark:border-white/10 dark:text-slate-300">
                      <Info icon={CalendarDays} value={event.event_date || "Date not set"} />
                      <Info icon={Clock} value={event.event_time || "Time not set"} />
                      <Info icon={MapPin} value={event.location || "GIU Campus"} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function Info({ icon: Icon, value }) {
  return (
    <div className="flex items-center gap-2">
      <Icon size={16} className="text-[#0EA5E9]" />
      <span>{value}</span>
    </div>
  );
}