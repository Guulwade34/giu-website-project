import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function HomeGalleryPreview() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(`${API}/gallery/list.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const published = (data.data || [])
            .filter((item) => item.status === "published")
            .slice(0, 6);

          setItems(published);
        }
      })
      .catch((err) => console.log("GALLERY LOAD ERROR:", err));
  }, []);

  if (!items.length) return null;

  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 dark:bg-[#020617]">
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-emerald-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-black uppercase tracking-[0.3em] text-[#0CACEF]">
              Campus Gallery
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#065F46] dark:text-white md:text-5xl">
              Life at GIU
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Explore memorable moments, campus activities, academic events,
              student life, conferences and university achievements.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white shadow-xl transition hover:scale-105"
          >
            View Full Gallery
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden rounded-[2rem] shadow-xl ${
                index === 0 || index === 3
                  ? "md:col-span-2 md:row-span-2 h-[420px]"
                  : "h-[210px]"
              }`}
            >
              <img
                src={
                  item.image
                    ? `${API}/uploads/gallery/${item.image}`
                    : "https://images.unsplash.com/photo-1523050854058-8df90110c9f0"
                }
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute left-5 top-5 rounded-full bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-wide text-white backdrop-blur-xl">
                {item.category || "Gallery"}
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xl">
                  <ImageIcon size={20} />
                </div>

                <h3 className="line-clamp-2 text-2xl font-black">
                  {item.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/80">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}