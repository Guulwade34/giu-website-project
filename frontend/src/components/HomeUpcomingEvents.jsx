import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, ArrowRight, Clock } from "lucide-react";
import { motion } from "framer-motion";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function HomeUpcomingEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch(`${API}/events/latest.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setEvents(data.data || []);
        }
      })
      .catch((err) => console.log("EVENTS LOAD ERROR:", err));
  }, []);

  if (!events.length) return null;

  return (
    <section className="bg-white px-5 py-24 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-black uppercase tracking-widest text-[#0CACEF]">
              Upcoming Events
            </p>

            <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white md:text-5xl">
              Campus Events & Activities
            </h2>

            <p className="mt-4 max-w-2xl font-semibold leading-7 text-slate-600 dark:text-slate-300">
              Discover upcoming seminars, workshops, conferences and university
              activities at Gedo International University.
            </p>
          </div>

          <Link
            to="/events"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-7 py-4 font-black text-white shadow-xl transition hover:scale-105"
          >
            View All Events
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition-all duration-300 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={
                    event.image
                      ? `${API}/uploads/events/${event.image}`
                      : "https://images.unsplash.com/photo-1511578314322-379afb476865"
                  }
                  alt={event.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute left-5 top-5 rounded-2xl bg-white px-5 py-4 text-center shadow-xl">
                  <p className="text-sm font-black text-[#0CACEF]">
                    {formatMonth(event.event_date)}
                  </p>
                  <p className="text-3xl font-black text-[#065F46]">
                    {formatDay(event.event_date)}
                  </p>
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-wide text-white backdrop-blur-xl">
                    {event.category || "University Event"}
                  </span>
                </div>
              </div>

              <div className="p-7">
                <h3 className="line-clamp-2 text-2xl font-black text-slate-900 dark:text-white">
                  {event.title}
                </h3>

                <p className="mt-4 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                  {event.excerpt || event.description || event.content}
                </p>

                <div className="mt-6 space-y-3">
                  {event.event_date && (
                    <Info icon={CalendarDays}>
                      {event.event_date}
                    </Info>
                  )}

                  {event.event_time && (
                    <Info icon={Clock}>
                      {event.event_time}
                    </Info>
                  )}

                  {event.location && (
                    <Info icon={MapPin}>
                      {event.location}
                    </Info>
                  )}
                </div>

                <Link
                  to={`/events/${event.id}`}
                  className="mt-7 inline-flex items-center gap-2 font-black text-[#0CACEF]"
                >
                  View Details
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Info({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-3 font-bold text-slate-500 dark:text-slate-400">
      <Icon size={18} className="text-[#0CACEF]" />
      <span>{children}</span>
    </div>
  );
}

function formatMonth(date) {
  if (!date) return "EVENT";

  return new Date(date).toLocaleString("en", {
    month: "short",
  });
}

function formatDay(date) {
  if (!date) return "—";

  return new Date(date).getDate();
}