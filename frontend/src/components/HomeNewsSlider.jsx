import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

import slide1 from "../assets/hero-1.jpeg";
import slide2 from "../assets/hero-2.jpeg";
import slide3 from "../assets/hero-3.jpeg";

const news = [
  {
    id: "1",
    title: "GIU Hosts Annual Tech Conference",
    date: "March 20, 2026",
    image: slide1,
    category: "Events",
  },
  {
    id: "2",
    title: "New Modern Classrooms Opened",
    date: "April 5, 2026",
    image: slide2,
    category: "Campus",
  },
  {
    id: "3",
    title: "Student Innovation Fair 2026",
    date: "May 10, 2026",
    image: slide3,
    category: "Students",
  },
];

export default function HomeNewsSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % news.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const active = news[index];

  return (
    <section className="bg-slate-50 px-5 py-20 dark:bg-[#020617] lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-[#0EA5E9]">
              Latest Updates
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white md:text-5xl">
              News & Events
            </h2>

            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
              Stay connected with GIU announcements, activities, and campus
              life.
            </p>
          </div>

          <Link
            to="/news"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-6 py-3 font-black text-white shadow-lg transition hover:scale-105"
          >
            View All News <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Link
            to={`/news/${active.id}`}
            className="group relative h-[520px] overflow-hidden rounded-[3rem] bg-slate-950 shadow-2xl"
          >
            <img
              src={active.image}
              alt={active.title}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-80 transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

            <div className="absolute left-8 top-8 rounded-full bg-white px-4 py-2 text-xs font-black text-[#065F46]">
              {active.category}
            </div>

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="flex items-center gap-2 text-sm font-bold text-white/80">
                <Calendar size={16} />
                {active.date}
              </p>

              <h3 className="mt-4 max-w-3xl text-4xl font-black md:text-6xl">
                {active.title}
              </h3>

              <p className="mt-5 inline-flex items-center gap-2 font-black text-emerald-300">
                Read Full Story <ArrowRight size={17} />
              </p>
            </div>
          </Link>

          <div className="grid gap-5">
            {news.map((item, i) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setIndex(i)}
                className={`flex gap-4 rounded-[2rem] p-4 text-left shadow-lg transition ${
                  i === index
                    ? "bg-slate-950 text-white dark:bg-white/15"
                    : "bg-white text-slate-900 hover:-translate-y-1 dark:bg-white/10 dark:text-white"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-28 w-32 rounded-2xl object-cover object-center"
                />

                <div>
                  <span
                    className={`text-xs font-black ${
                      i === index ? "text-emerald-300" : "text-[#0EA5E9]"
                    }`}
                  >
                    {item.category}
                  </span>

                  <h4 className="mt-2 font-black leading-snug">
                    {item.title}
                  </h4>

                  <p
                    className={`mt-2 flex items-center gap-2 text-sm ${
                      i === index
                        ? "text-white/70"
                        : "text-slate-500 dark:text-slate-300"
                    }`}
                  >
                    <Calendar size={14} />
                    {item.date}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}