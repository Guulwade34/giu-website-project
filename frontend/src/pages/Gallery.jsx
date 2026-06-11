import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Image as ImageIcon,
  PlayCircle,
  Search,
  Star,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";


const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const [preview, setPreview] = useState(null);
  
const navigate = useNavigate();

  const loadGallery = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/gallery/list.php`);

      if (res.data?.success) {
        setGallery(res.data.data || []);
      }
    } catch (error) {
      console.log("GALLERY LOAD ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const categories = [
    "All",
    ...new Set(gallery.map((item) => item.category).filter(Boolean)),
  ];

  const filteredGallery = useMemo(() => {
    return gallery.filter((item) => {
      const matchCategory =
        category === "All" || item.category === category;

      const matchSearch =
        `${item.title || ""} ${item.description || ""}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [gallery, category, search]);

  const mediaUrl = (item) => {
    if (!item?.image) return "/placeholder.jpg";

    return `${API}/uploads/gallery/${item.image}?v=${item.id}-${item.updated_at || item.image}`;
  };

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-[#020617]">
      {/* HERO */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#065F46] via-[#0B3B8C] to-[#0EA5E9] px-5 py-28 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-400 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-emerald-400 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-black backdrop-blur">
            <ImageIcon size={16} />
            GIU Media Gallery
          </div>

          <h1 className="mt-6 text-5xl font-black md:text-7xl">
            University Gallery
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/85">
            Explore campus life, graduation moments, university events,
            conferences, research activities and student experiences at
            Gedo International University.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        {/* FILTERS */}
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* SEARCH */}
          <div className="relative w-full lg:max-w-md">
            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search gallery..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 pr-5 font-semibold outline-none shadow-sm focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-white/10 dark:text-white"
            />
          </div>

          {/* CATEGORIES */}
          <div className="flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
              onClick={() => navigate(`/gallery/${item.id}`)}
                className={`rounded-full px-5 py-3 text-sm font-black transition ${
                  category === item
                    ? "bg-gradient-to-r from-[#065F46] to-[#0EA5E9] text-white shadow-lg"
                    : "bg-white text-slate-700 shadow hover:bg-slate-100 dark:bg-white/10 dark:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="h-[340px] animate-pulse rounded-[2rem] bg-white dark:bg-white/10"
              />
            ))}
          </div>
        ) : filteredGallery.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-16 text-center shadow-xl dark:bg-white/10">
            <ImageIcon
              size={70}
              className="mx-auto text-[#0EA5E9]"
            />

            <h2 className="mt-6 text-3xl font-black text-slate-900 dark:text-white">
              No Gallery Media Found
            </h2>

            <p className="mt-3 text-slate-500 dark:text-slate-300">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-white/10"
              >
                {/* MEDIA */}
                <div className="relative h-72 overflow-hidden bg-slate-100 dark:bg-slate-900">
                  {item.media_type === "youtube" ? (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-red-500 to-red-700 text-white">
                      <PlayCircle size={70} />
                    </div>
                  ) : item.media_type === "video" ? (
                    <video
                      src={mediaUrl(item)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={mediaUrl(item)}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder.jpg";
                      }}
                    />
                  )}

                  <div className="absolute left-4 top-4 flex gap-2">
                    <span className="rounded-full bg-black/70 px-4 py-1 text-xs font-black uppercase tracking-wide text-white backdrop-blur">
                      {item.category}
                    </span>

                    {Number(item.featured) === 1 && (
                      <span className="rounded-full bg-yellow-400 px-4 py-1 text-xs font-black uppercase tracking-wide text-slate-900">
                        Featured
                      </span>
                    )}
                  </div>

              
                   <button
                    onClick={() => navigate(`/gallery/${item.id}`)}
                    className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/40 group-hover:opacity-100"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-slate-900 shadow-2xl">
                      {item.media_type === "youtube" ||
                      item.media_type === "video" ? (
                        <PlayCircle size={40} />
                      ) : (
                        <ImageIcon size={36} />
                      )}
                    </div>
                  </button>
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="line-clamp-2 text-2xl font-black text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500 dark:text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-300">
                      <CalendarDays size={16} />
                      {new Date(item.created_at).toLocaleDateString()}
                    </div>

                    <button
                      onClick={() => setPreview(item)}
                      className="rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-5 py-2 text-xs font-black uppercase tracking-wide text-white shadow-lg"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {preview && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm">
          <div className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl dark:bg-[#0F172A]">
            <button
              onClick={() => setPreview(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 text-slate-900 shadow-2xl dark:bg-white/10 dark:text-white"
            >
              <X size={24} />
            </button>

            <div className="overflow-hidden rounded-t-[2rem] bg-slate-100 dark:bg-slate-900">
              {preview.media_type === "youtube" ? (
                <iframe
                  src={preview.youtube_url.replace(
                    "watch?v=",
                    "embed/"
                  )}
                  title={preview.title}
                  className="h-[500px] w-full"
                  allowFullScreen
                />
              ) : preview.media_type === "video" ? (
                <video
                  controls
                  autoPlay
                  src={mediaUrl(preview)}
                  className="w-full"
                />
              ) : (
                <img
                  src={mediaUrl(preview)}
                  alt={preview.title}
                  className="max-h-[80vh] w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/placeholder.jpg";
                  }}
                />
              )}
            </div>

            <div className="p-8">
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full bg-[#065F46]/10 px-5 py-2 text-xs font-black uppercase tracking-wide text-[#065F46]">
                  {preview.category}
                </span>

                {Number(preview.featured) === 1 && (
                  <span className="rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-wide text-slate-900">
                    Featured
                  </span>
                )}
              </div>

              <h2 className="mt-6 text-4xl font-black text-slate-900 dark:text-white">
                {preview.title}
              </h2>

              <p className="mt-6 text-lg leading-9 text-slate-600 dark:text-slate-300">
                {preview.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}