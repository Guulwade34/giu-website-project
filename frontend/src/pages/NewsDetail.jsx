import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  User,
  Eye,
  Tag,
  ArrowRight,
  Share2,
} from "lucide-react";
import { motion } from "framer-motion";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function NewsDetail() {
  const { id } = useParams();

  const [news, setNews] = useState(null);
  const [relatedNews, setRelatedNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, [id]);

  const loadNews = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API}/news/detail.php?id=${id}`);
      const data = await res.json();

      if (data.success) {
        setNews(data.data);
        setRelatedNews(data.related || []);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (error) {
      console.log("NEWS DETAIL ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
        <div className="mx-auto max-w-6xl px-5">
          <div className="h-[500px] animate-pulse rounded-[3rem] bg-slate-200 dark:bg-slate-800" />
        </div>
      </section>
    );
  }

  if (!news) {
    return (
      <section className="min-h-screen bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="text-4xl font-black text-[#065F46] dark:text-white">
            News not found
          </h2>

          <Link
            to="/news"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white"
          >
            Back to News
          </Link>
        </div>
      </section>
    );
  }

  const imageUrl = news.image
    ? `${API}/uploads/news/${news.image}`
    : "https://images.unsplash.com/photo-1523050854058-8df90110c9f0";

  return (
    <section className="min-h-screen bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Link
          to="/news"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-black text-[#065F46] shadow-lg transition hover:-translate-x-1 dark:bg-white/10 dark:text-white"
        >
          <ArrowLeft size={18} />
          Back to News
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.35fr]">
          <article>
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              className="overflow-hidden rounded-[3rem] bg-white shadow-2xl dark:bg-slate-900"
            >
              <div className="relative h-[520px] overflow-hidden">
                <img
                  src={imageUrl}
                  alt={news.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="absolute bottom-8 left-8 right-8">
                  <div className="mb-5 flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9] px-5 py-2 text-sm font-black text-white shadow-xl">
                      <Tag size={15} />
                      {news.category || "News"}
                    </span>

                    {Number(news.featured) === 1 && (
                      <span className="rounded-full bg-yellow-400 px-5 py-2 text-sm font-black text-slate-950 shadow-xl">
                        Featured
                      </span>
                    )}
                  </div>

                  <h1 className="max-w-5xl text-4xl font-black leading-tight text-white md:text-6xl">
                    {news.title}
                  </h1>
                </div>
              </div>

              <div className="p-8 md:p-10">
                <div className="flex flex-wrap gap-5 text-sm font-bold text-slate-500 dark:text-slate-300">
                  <Meta icon={Calendar}>
                    {news.created_at?.slice(0, 10)}
                  </Meta>

                  <Meta icon={User}>
                    {news.author || "GIU Media Team"}
                  </Meta>

                  <Meta icon={Eye}>
                    {news.views || 0} views
                  </Meta>
                </div>

                {news.excerpt && (
                  <div className="mt-8 rounded-[2rem] border-l-4 border-[#0EA5E9] bg-cyan-50 p-6 text-xl font-bold leading-9 text-slate-700 dark:bg-cyan-400/10 dark:text-slate-200">
                    {news.excerpt}
                  </div>
                )}

                <div className="prose prose-lg mt-10 max-w-none leading-9 text-slate-700 dark:prose-invert dark:text-slate-300">
                  {(news.content || news.excerpt || "")
                    .split("\n")
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4 border-t border-slate-200 pt-8 dark:border-white/10">
                  <button
                    onClick={() => navigator.clipboard.writeText(window.location.href)}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-6 py-4 font-black text-slate-700 transition hover:bg-[#0EA5E9] hover:text-white dark:bg-white/10 dark:text-white"
                  >
                    <Share2 size={18} />
                    Copy Link
                  </button>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-6 py-4 font-black text-white shadow-xl"
                  >
                    Contact GIU
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-[2rem] bg-white p-6 shadow-xl dark:bg-slate-900">
              <h3 className="text-2xl font-black text-[#065F46] dark:text-white">
                Article Info
              </h3>

              <div className="mt-6 space-y-4">
                <Info label="Category" value={news.category || "News"} />
                <Info label="Author" value={news.author || "GIU Media"} />
                <Info label="Date" value={news.created_at?.slice(0, 10)} />
                <Info label="Views" value={news.views || 0} />
              </div>
            </div>

            {relatedNews.length > 0 && (
              <div className="rounded-[2rem] bg-white p-6 shadow-xl dark:bg-slate-900">
                <h3 className="text-2xl font-black text-[#065F46] dark:text-white">
                  Related News
                </h3>

                <div className="mt-6 space-y-5">
                  {relatedNews.map((item) => (
                    <Link
                      key={item.id}
                      to={`/news/${item.id}`}
                      className="group flex gap-4 rounded-2xl p-3 transition hover:bg-slate-50 dark:hover:bg-white/10"
                    >
                      <img
                        src={
                          item.image
                            ? `${API}/uploads/news/${item.image}`
                            : "https://images.unsplash.com/photo-1523050854058-8df90110c9f0"
                        }
                        alt={item.title}
                        className="h-20 w-24 rounded-2xl object-cover"
                      />

                      <div>
                        <p className="text-xs font-black uppercase text-[#0EA5E9]">
                          {item.category || "News"}
                        </p>

                        <h4 className="mt-1 line-clamp-2 font-black text-slate-800 group-hover:text-[#0EA5E9] dark:text-white">
                          {item.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

function Meta({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 dark:bg-white/10">
      <Icon size={16} className="text-[#0EA5E9]" />
      {children}
    </span>
  );
}

function Info({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-white/10">
      <span className="font-bold text-slate-500 dark:text-slate-400">
        {label}
      </span>

      <span className="text-right font-black text-slate-900 dark:text-white">
        {value}
      </span>
    </div>
  );
}