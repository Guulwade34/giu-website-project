import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {
  ArrowRight,
  Bookmark,
  Calendar,

  Flame,
 
  Search,
  User,
} from "lucide-react";
const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://giuwebsite.infinityfreeapp.com/giu-api";



export default function News() {
  const [newsData, setNewsData] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("giu_bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const res = await axios.get(
  `${API_URL}/news/list.php?status=published`
);

        if (res.data?.success) {
          setNewsData(res.data.data || []);
        }
      } catch (error) {
        console.log("PUBLIC NEWS ERROR:", error);
      }
    };

    loadNews();
  }, []);

  const toggleBookmark = (e, id) => {
    e.preventDefault();
    e.stopPropagation();

    const updated = bookmarks.includes(id)
      ? bookmarks.filter((item) => item !== id)
      : [...bookmarks, id];

    setBookmarks(updated);
    localStorage.setItem("giu_bookmarks", JSON.stringify(updated));
  };

  const categories = useMemo(() => {
    const dynamicCategories = [
      ...new Set(
        newsData
          .map((item) => item.category)
          .filter(Boolean)
      ),
    ];

    return ["All", ...dynamicCategories];
  }, [newsData]);

  const filteredNews = newsData.filter((item) => {
    const matchSearch =
      (item.title || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (item.category || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (item.excerpt || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchCategory =
      activeCategory === "All" ||
      item.category === activeCategory;

    return matchSearch && matchCategory;
  });

  const featured = filteredNews[0];
  const sideFeatured = filteredNews.slice(1, 3);

  const savedNews = filteredNews.filter((item) =>
    bookmarks.includes(String(item.id))
  );

  if (!featured) {
    return (
      <section className="min-h-screen bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
        <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
          <h2 className="text-4xl font-black text-[#065F46] dark:text-white">
            No News Available
          </h2>

          <p className="mt-4 text-slate-500 dark:text-slate-300">
            Published news from admin panel will appear here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 pb-24 pt-32 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-[#0EA5E9]">
              GIU Newsroom
            </p>

            <h1 className="mt-3 text-4xl font-black text-[#065F46] dark:text-white md:text-6xl">
              News & Events
            </h1>

            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
              Stay updated with university announcements, campus activities,
              academic events, and student achievements.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow dark:bg-white/10">
            <Search size={18} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search newsroom..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none dark:text-white"
            />
          </div>
        </div>

        <div className="sticky top-28 z-30 mb-10 flex gap-3 overflow-x-auto rounded-2xl bg-white/80 p-3 shadow-xl backdrop-blur dark:bg-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-black transition ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-[#065F46] to-[#0EA5E9] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <Link
            to={`/news/${featured.slug || featured.id}`}
            className="group relative min-h-[560px] overflow-hidden rounded-[3rem] bg-slate-950 shadow-2xl"
          >
            <img
              src={`${API_URL}/uploads/news/${featured.image}`}
              alt={featured.title}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-80 transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            <div className="absolute left-8 right-8 top-8 flex items-center justify-between">
              {Number(featured.featured) === 1 && (
                <span className="rounded-full bg-red-500 px-4 py-2 text-xs font-black uppercase tracking-wide text-white">
                  Breaking
                </span>
              )}

              <button
                type="button"
                onClick={(e) =>
                  toggleBookmark(e, String(featured.id))
                }
                className={`rounded-full p-3 backdrop-blur transition ${
                  bookmarks.includes(String(featured.id))
                    ? "bg-[#0EA5E9] text-white"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                <Bookmark
                  size={20}
                  fill={
                    bookmarks.includes(String(featured.id))
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>
            </div>

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="mb-4 flex flex-wrap gap-4 text-sm font-semibold text-white/80">
                <span className="flex items-center gap-2">
                  <Calendar size={16} />
                  {featured.created_at?.slice(0, 10)}
                </span>

                <span className="flex items-center gap-2">
                  <User size={16} />
                  {featured.author || "GIU Media"}
                </span>
              </div>

              <h2 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
                {featured.title}
              </h2>

              <p className="mt-4 max-w-2xl leading-8 text-white/85">
                {featured.excerpt}
              </p>
            </div>
          </Link>

          <div className="space-y-6">
            {sideFeatured.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.slug || item.id}`}
                className="group flex gap-4 overflow-hidden rounded-[2rem] bg-white p-4 shadow-xl transition hover:-translate-y-1 dark:bg-white/10"
              >
                <div className="h-36 w-36 shrink-0 overflow-hidden rounded-2xl">
                  <img
                    src={`${API_URL}/uploads/news/${item.image}`}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#0EA5E9]">
                    <Flame size={14} />
                    {item.category || "General"}
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-xl font-black text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-300">
                    {item.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.created_at?.slice(0, 10)}
                    </span>

                    <span className="flex items-center gap-1">
                      <ArrowRight size={14} />
                      Read More
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredNews.slice(3).map((item) => (
            <Link
              key={item.id}
              to={`/news/${item.slug || item.id}`}
              className="group overflow-hidden rounded-[2rem] bg-white shadow-xl transition hover:-translate-y-2 dark:bg-white/10"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={`${API_URL}/uploads/news/${item.image}`}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                {Number(item.featured) === 1 && (
                  <div className="absolute left-4 top-4 rounded-full bg-red-500 px-4 py-2 text-xs font-black uppercase tracking-wide text-white">
                    Featured
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center gap-3 text-xs font-black uppercase tracking-wide text-[#0EA5E9]">
                  <span>{item.category || "General"}</span>
                </div>

                <h3 className="line-clamp-2 text-2xl font-black text-slate-900 transition group-hover:text-[#0EA5E9] dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                  {item.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-white/10">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-300">
                    <User size={15} />
                    {item.author || "GIU Media"}
                  </div>

                  <div className="flex items-center gap-4 text-sm font-bold text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.created_at?.slice(0, 10)}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}