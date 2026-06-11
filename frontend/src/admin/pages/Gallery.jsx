import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Eye,
  Image as ImageIcon,
  Pencil,
  PlayCircle,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  title: "",
  category: "Campus",
  media_type: "image",
  youtube_url: "",
  description: "",
  featured: 0,
  status: "published",
  image: null,
};

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const loadGallery = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/gallery/list.php`);

      if (res.data?.success) {
        setGallery(res.data.data || []);
      }
    } catch (error) {
      console.log("GALLERY LOAD ERROR:", error);
      alert("Failed to load gallery");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const filteredGallery = useMemo(() => {
    return gallery.filter((item) =>
      `${item.title || ""} ${item.category || ""} ${item.media_type || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [gallery, search]);

  const mediaUrl = (item) => {
    if (!item?.image) return "/placeholder.jpg";
    return `${API}/uploads/gallery/${item.image}?v=${item.id}-${item.updated_at || item.image}`;
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditing(null);
  };

  const saveGallery = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const data = new FormData();

      data.append("title", form.title);
      data.append("category", form.category);
      data.append("media_type", form.media_type);
      data.append("youtube_url", form.youtube_url);
      data.append("description", form.description);
      data.append("featured", form.featured);
      data.append("status", form.status);

      if (form.image) {
        data.append("image", form.image);
      }

      if (editing) {
        data.append("id", editing.id);

        const res = await axios.post(`${API}/gallery/update.php`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        if (!res.data?.success) {
          alert(res.data?.message || "Failed to update gallery");
          return;
        }
      } else {
        const res = await axios.post(`${API}/gallery/create.php`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        if (!res.data?.success) {
          alert(res.data?.message || "Failed to create gallery");
          return;
        }
      }

      resetForm();
      await loadGallery();

      alert(editing ? "Gallery updated successfully" : "Gallery created successfully");
    } catch (error) {
      console.log("GALLERY SAVE ERROR:", error);
      alert(error.response?.data?.message || "Failed to save gallery");
    } finally {
      setSaving(false);
    }
  };

  const editGallery = (item) => {
    setEditing(item);

    setForm({
      title: item.title || "",
      category: item.category || "Campus",
      media_type: item.media_type || "image",
      youtube_url: item.youtube_url || "",
      description: item.description || "",
      featured: Number(item.featured || 0),
      status: item.status || "published",
      image: null,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteGallery = async (id) => {
    if (!window.confirm("Delete this gallery item?")) return;

    try {
      const data = new FormData();
      data.append("id", id);

      const res = await axios.post(`${API}/gallery/delete.php`, data);

      if (res.data?.success) {
        await loadGallery();
      } else {
        alert(res.data?.message || "Failed to delete gallery");
      }
    } catch (error) {
      console.log("GALLERY DELETE ERROR:", error);
      alert("Failed to delete gallery");
    }
  };

  return (
    <AdminLayout
      title="Gallery CMS"
      subtitle="Manage university media gallery, photos, videos and campus media."
    >
      <div className="space-y-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/60">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-emerald-50" />

          <div className="relative z-10 flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46]">
                <ImageIcon size={16} />
                GIU Gallery CMS
              </div>

              <h1 className="mt-5 text-5xl font-black text-slate-950">
                Media{" "}
                <span className="bg-gradient-to-r from-[#065F46] to-[#0EA5E9] bg-clip-text text-transparent">
                  Gallery
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-slate-500">
                Upload university photos, videos, events, graduation moments and
                YouTube content.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <StatCard icon={ImageIcon} title="Total Media" value={gallery.length} />
              <StatCard
                icon={Star}
                title="Featured"
                value={gallery.filter((g) => Number(g.featured) === 1).length}
              />
            </div>
          </div>
        </div>

        <form
          onSubmit={saveGallery}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/50"
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white shadow-xl">
              <Plus size={24} />
            </div>

            <div>
              <h2 className="text-3xl font-black text-slate-950">
                {editing ? "Update Gallery Media" : "Add Gallery Media"}
              </h2>

              <p className="mt-1 font-semibold text-slate-500">
                Use image upload, video upload, or YouTube media.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Input
              label="Media Title"
              value={form.title}
              onChange={(v) => setForm({ ...form, title: v })}
              required
            />

            <Select
              label="Category"
              value={form.category}
              onChange={(v) => setForm({ ...form, category: v })}
              options={[
                "Campus",
                "Graduation",
                "Students",
                "Research",
                "Sports",
                "Conference",
                "Events",
              ]}
            />

            <Select
              label="Media Type"
              value={form.media_type}
              onChange={(v) => setForm({ ...form, media_type: v, image: null })}
              options={["image", "video", "youtube"]}
            />

            <Select
              label="Status"
              value={form.status}
              onChange={(v) => setForm({ ...form, status: v })}
              options={["published", "draft"]}
            />

            <Select
              label="Featured"
              value={String(form.featured)}
              onChange={(v) => setForm({ ...form, featured: Number(v) })}
              options={["0", "1"]}
            />

            {form.media_type === "youtube" ? (
              <Input
                label="YouTube URL"
                value={form.youtube_url}
                onChange={(v) => setForm({ ...form, youtube_url: v })}
                placeholder="https://www.youtube.com/watch?v=..."
              />
            ) : (
              <div>
                <label className="mb-2 block text-sm font-black text-slate-700">
                  Upload {form.media_type === "video" ? "Video" : "Image"}
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50 p-8 transition hover:bg-cyan-100">
                  <Upload className="text-[#0EA5E9]" size={40} />

                  <p className="mt-4 text-lg font-black text-slate-900">
                    Click to Upload
                  </p>

                  <p className="mt-1 text-center font-semibold text-slate-500">
                    JPG, PNG, WEBP, MP4 supported
                  </p>

                  {form.image && (
                    <p className="mt-3 rounded-full bg-white px-4 py-2 text-xs font-black text-[#065F46] shadow">
                      Selected: {form.image.name}
                    </p>
                  )}

                  <input
                    type="file"
                    hidden
                    accept={
                      form.media_type === "video"
                        ? "video/mp4,video/webm"
                        : "image/*"
                    }
                    onChange={(e) =>
                      setForm({
                        ...form,
                        image: e.target.files?.[0] || null,
                      })
                    }
                  />
                </label>

                {editing?.image && !form.image && (
                  <p className="mt-2 text-xs font-semibold text-slate-500">
                    Current file: {editing.image}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-black text-slate-700">
              Description
            </label>

            <textarea
              rows={5}
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold outline-none focus:ring-4 focus:ring-cyan-100"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              disabled={saving}
              className="rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white shadow-xl disabled:opacity-60"
            >
              {saving ? "Saving..." : editing ? "Update Media" : "Save Media"}
            </button>

            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-2xl border border-slate-200 px-7 py-4 font-black text-slate-700"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <div className="relative w-full lg:w-[420px]">
          <Search
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search media..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 pr-5 font-semibold outline-none shadow-sm focus:ring-4 focus:ring-cyan-100"
          />
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[320px] animate-pulse rounded-[2rem] bg-white"
              />
            ))}
          </div>
        ) : filteredGallery.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-16 text-center shadow-xl">
            <ImageIcon size={60} className="mx-auto text-[#0EA5E9]" />

            <h2 className="mt-5 text-3xl font-black text-slate-900">
              No Media Found
            </h2>
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden bg-slate-100">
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
                </div>

                <div className="p-5">
                  <h3 className="line-clamp-2 text-xl font-black text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 font-semibold leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setPreview(item)}
                        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 transition hover:bg-cyan-100"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => editGallery(item)}
                        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition hover:bg-blue-100"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteGallery(item.id)}
                        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-700 transition hover:bg-red-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <span
                      className={`rounded-full px-4 py-1 text-xs font-black uppercase tracking-wide ${
                        item.status === "published"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {preview && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm">
            <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 shadow-xl"
              >
                <X size={22} />
              </button>

              <div className="overflow-hidden rounded-t-[2rem] bg-slate-100">
                {preview.media_type === "youtube" ? (
                  <iframe
                    src={preview.youtube_url.replace("watch?v=", "embed/")}
                    title={preview.title}
                    className="h-[500px] w-full"
                    allowFullScreen
                  />
                ) : preview.media_type === "video" ? (
                  <video controls src={mediaUrl(preview)} className="w-full" />
                ) : (
                  <img
                    src={mediaUrl(preview)}
                    alt={preview.title}
                    className="w-full"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/placeholder.jpg";
                    }}
                  />
                )}
              </div>

              <div className="p-8">
                <h2 className="text-4xl font-black text-slate-950">
                  {preview.title}
                </h2>

                <p className="mt-5 leading-8 text-slate-600">
                  {preview.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

function StatCard({ icon: Icon, title, value }) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white shadow-lg">
        <Icon size={26} />
      </div>

      <h3 className="mt-5 text-4xl font-black text-slate-950">{value}</h3>

      <p className="mt-1 text-sm font-black uppercase tracking-wide text-slate-500">
        {title}
      </p>
    </div>
  );
}

function Input({ label, value, onChange, placeholder = "", required = false }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700">
        {label}
      </label>

      <input
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold outline-none focus:ring-4 focus:ring-cyan-100"
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold outline-none focus:ring-4 focus:ring-cyan-100"
      >
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}