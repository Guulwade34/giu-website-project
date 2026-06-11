import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  CalendarDays,
  Copy,
  Facebook,
  Image as ImageIcon,
  PlayCircle,
  Share2,
  Tag,
} from "lucide-react";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function GalleryDetails() {
  const { id } = useParams();

  const [gallery, setGallery] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  const mediaUrl = (item) => {
    if (!item?.image) return "/placeholder.jpg";
    return `${API}/uploads/gallery/${item.image}?v=${item.id}-${
      item.updated_at || item.image
    }`;
  };

  const loadGallery = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/gallery/single.php?id=${id}`);

      if (res.data?.success) {
        setGallery(res.data.data);
        loadRelated(res.data.data);
      }
    } catch (error) {
      console.log("GALLERY DETAILS ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadRelated = async (currentItem) => {
    try {
      const res = await axios.get(`${API}/gallery/list.php`);

      if (res.data?.success) {
        const data = (res.data.data || [])
          .filter(
            (item) =>
              item.category === currentItem.category &&
              String(item.id) !== String(currentItem.id)
          )
          .slice(0, 4);

        setRelated(data);
      }
    } catch (error) {
      console.log("RELATED GALLERY ERROR:", error);
    }
  };

  useEffect(() => {
    loadGallery();
  }, [id]);

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    alert("Gallery link copied!");
  };

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#020617]">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#0EA5E9] border-t-transparent" />
      </section>
    );
  }

  if (!gallery) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-5 text-center dark:bg-[#020617]">
        <ImageIcon size={70} className="text-[#0EA5E9]" />

        <h1 className="mt-6 text-4xl font-black text-slate-900 dark:text-white">
          Gallery Item Not Found
        </h1>

        <Link
          to="/gallery"
          className="mt-6 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white"
        >
          Back To Gallery
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 pb-24 dark:bg-[#020617]">
      {/* HERO */}
      <div className="relative overflow-hidden bg-slate-950">
        <div className="relative h-[55vh] md:h-[72vh]">
          {gallery.media_type === "youtube" ? (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-red-600 to-red-800 text-white">
              <PlayCircle size={100} />
            </div>
          ) : gallery.media_type === "video" ? (
            <video
              src={mediaUrl(gallery)}
              className="h-full w-full object-cover opacity-80"
            />
          ) : (
            <img
              src={mediaUrl(gallery)}
              alt={gallery.title}
              className="h-full w-full object-cover opacity-80"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/placeholder.jpg";
              }}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10" />

          <div className="absolute bottom-10 left-0 right-0 z-10 mx-auto max-w-7xl px-5 lg:px-8">
            <Link
              to="/gallery"
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-black text-white backdrop-blur transition hover:bg-white hover:text-slate-900"
            >
              <ArrowLeft size={17} />
              Back to Gallery
            </Link>

            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9] px-5 py-2 text-xs font-black uppercase tracking-wide text-white">
                <Tag size={14} />
                {gallery.category || "Gallery"}
              </span>

              {Number(gallery.featured) === 1 && (
                <span className="rounded-full bg-yellow-400 px-5 py-2 text-xs font-black uppercase tracking-wide text-slate-900">
                  Featured
                </span>
              )}
            </div>

            <h1 className="mt-6 max-w-5xl text-4xl font-black leading-tight text-white md:text-7xl">
              {gallery.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-12 grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_360px] lg:px-8">
        {/* MAIN */}
        <main className="relative z-20 space-y-8">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl dark:border-white/10 dark:bg-[#0F172A]">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
              Gallery Description
            </h2>

            <p className="mt-6 whitespace-pre-line text-lg leading-9 text-slate-600 dark:text-slate-300">
              {gallery.description || "No description available."}
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#0F172A]">
            {gallery.media_type === "youtube" ? (
              <iframe
                src={gallery.youtube_url?.replace("watch?v=", "embed/")}
                title={gallery.title}
                className="h-[560px] w-full"
                allowFullScreen
              />
            ) : gallery.media_type === "video" ? (
              <video controls src={mediaUrl(gallery)} className="w-full" />
            ) : (
              <img
                src={mediaUrl(gallery)}
                alt={gallery.title}
                className="max-h-[780px] w-full object-contain"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/placeholder.jpg";
                }}
              />
            )}
          </div>

          {related.length > 0 && (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl dark:border-white/10 dark:bg-[#0F172A]">
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                Related Gallery
              </h2>

              <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/gallery/${item.id}`}
                    className="group overflow-hidden rounded-3xl bg-slate-50 shadow-sm transition hover:-translate-y-2 hover:shadow-xl dark:bg-white/10"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-200 dark:bg-slate-900">
                      {item.media_type === "youtube" ? (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-red-500 to-red-700 text-white">
                          <PlayCircle size={42} />
                        </div>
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
                    </div>

                    <div className="p-5">
                      <p className="text-xs font-black uppercase tracking-wide text-[#0EA5E9]">
                        {item.category || "Gallery"}
                      </p>

                      <h3 className="mt-2 line-clamp-2 text-lg font-black text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* SIDEBAR */}
        <aside className="relative z-20 space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#0F172A]">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              Media Information
            </h3>

            <div className="mt-6 space-y-4">
              <InfoRow
                icon={Tag}
                label="Category"
                value={gallery.category || "Gallery"}
              />

              <InfoRow
                icon={ImageIcon}
                label="Media Type"
                value={gallery.media_type || "Image"}
              />

              <InfoRow
                icon={CalendarDays}
                label="Published"
                value={
                  gallery.created_at
                    ? new Date(gallery.created_at).toLocaleDateString()
                    : "Not available"
                }
              />
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-[#0F172A]">
            <div className="flex items-center gap-3">
              <Share2 className="text-[#0EA5E9]" size={23} />
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Share Media
              </h3>
            </div>

            <div className="mt-6 grid gap-3">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  window.location.href
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#1877F2] px-6 py-4 font-black text-white"
              >
                <Facebook size={18} />
                Facebook
              </a>

              <button
                onClick={copyLink}
                className="flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-6 py-4 font-black text-slate-800 transition hover:bg-slate-200 dark:bg-white/10 dark:text-white"
              >
                <Copy size={18} />
                Copy Link
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-5 dark:bg-white/10">
      <div className="flex items-center gap-3">
        <Icon size={20} className="text-[#0EA5E9]" />

        <div>
          <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {label}
          </p>

          <p className="mt-1 font-black text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}