import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function HomeLatestNews() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch(`${API}/news/latest.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setNews(data.data || []);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  if (!news.length) return null;

  return (
    <section className="bg-slate-50 px-5 py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-black uppercase tracking-widest text-[#0CACEF]">
              Latest Updates
            </p>

            <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white md:text-5xl">
              University News
            </h2>
          </div>

          <Link
            to="/news"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-7 py-4 font-black text-white shadow-xl lg:inline-flex"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {news.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition-all duration-300 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={
                    item.image
                      ? `${API}/uploads/news/${item.image}`
                      : "https://images.unsplash.com/photo-1523050854058-8df90110c9f0"
                  }
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-xl">
                  <CalendarDays size={15} />
                  {item.created_at?.split(" ")[0]}
                </div>
              </div>

              <div className="p-7">
                <h3 className="line-clamp-2 text-2xl font-black text-slate-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-4 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                  {item.description || item.content}
                </p>

                <Link
                  to={`/news/${item.id}`}
                  className="mt-6 inline-flex items-center gap-2 font-black text-[#0CACEF]"
                >
                  Read More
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