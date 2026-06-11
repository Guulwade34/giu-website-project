import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Edit,
  Eye,
  FileText,
  Image,
  Newspaper,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function News() {
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedNews, setSelectedNews] = useState(null);
  const [editingNews, setEditingNews] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const emptyForm = {
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    author: "",
    image: "",
    featured: 0,
    status: "published",
  };

  const [form, setForm] = useState(emptyForm);

  const fetchNews = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/news/list.php`, {
        withCredentials: true,
      });

      if (res.data?.success) {
        setNews(Array.isArray(res.data.data) ? res.data.data : []);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load news");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const filteredNews = useMemo(() => {
    return news.filter((item) =>
      `${item.title || ""} ${item.category || ""} ${item.author || ""} ${
        item.status || ""
      }`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [news, search]);

  const openCreate = () => {
    setEditingNews(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditingNews(item);
    setForm({
      title: item.title || "",
      slug: item.slug || "",
      excerpt: item.excerpt || "",
      content: item.content || "",
      category: item.category || "",
      author: item.author || "",
      image: "",
      featured: Number(item.featured || 0),
      status: item.status || "published",
    });
    setShowModal(true);
  };

  const saveNews = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      if (editingNews) {
        formData.append("id", editingNews.id);
      }

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      await axios.post(
        editingNews ? `${API}/news/update.php` : `${API}/news/create.php`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      setShowModal(false);
      setEditingNews(null);
      setForm(emptyForm);
      fetchNews();

      alert(editingNews ? "News updated successfully" : "News created successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save news");
    }
  };

  const deleteNews = async (id) => {
    if (!confirm("Delete this news?")) return;

    try {
      await axios.post(
        `${API}/news/delete.php`,
        { id },
        { withCredentials: true }
      );

      fetchNews();
      alert("News deleted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete news");
    }
  };

  const publishedCount = news.filter((n) => n.status === "published").length;
  const featuredCount = news.filter((n) => Number(n.featured) === 1).length;

  return (
    <AdminLayout
      title="News Management"
      subtitle="Create, publish and manage GIU website news."
    >
      <div className="space-y-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-100 bg-white p-6 shadow-2xl shadow-slate-200/80">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50" />
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-300/25 blur-3xl" />
          <div className="absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-emerald-300/25 blur-3xl" />

          <div className="relative z-10 grid gap-6 xl:grid-cols-[1.5fr_0.8fr] xl:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46]">
                <Newspaper size={18} />
                GIU Website News CMS
              </div>

              <h1 className="max-w-4xl text-4xl font-black leading-tight text-slate-950 lg:text-6xl">
                News Management{" "}
                <span className="bg-gradient-to-r from-[#065F46] to-[#0CACEF] bg-clip-text text-transparent">
                  Center
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-500">
                Manage university announcements, articles, featured stories,
                categories and published website content.
              </p>

              <button
                onClick={openCreate}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-3 font-black text-white shadow-lg shadow-cyan-500/25"
              >
                <Plus size={18} />
                Add News
              </button>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-[#065F46] to-[#0CACEF] p-6 text-white shadow-2xl shadow-cyan-900/20">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/20">
                <Newspaper size={34} />
              </div>

              <h3 className="mt-5 text-3xl font-black">{news.length}</h3>
              <p className="font-bold text-white/80">Total news articles</p>

              <div className="mt-6 rounded-2xl bg-white/15 p-4 text-sm font-semibold">
                Connected to live GIU website database.
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <StatCard title="Total News" value={news.length} icon={Newspaper} />
          <StatCard title="Published" value={publishedCount} icon={FileText} />
          <StatCard title="Featured" value={featuredCount} icon={Star} />
        </div>

        <div className="rounded-[2rem] border border-cyan-100 bg-white p-5 shadow-xl shadow-slate-200/70">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-2xl font-black text-[#065F46]">
                News Directory
              </h2>
              <p className="text-sm font-semibold text-slate-500">
                Search, view, edit and publish website news.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative w-full sm:w-[380px]">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search news..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none transition focus:ring-4 focus:ring-cyan-100"
                />
              </div>

              <button
                onClick={fetchNews}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-4 font-black text-white transition hover:bg-[#065F46]"
              >
                <RefreshCw size={18} />
                Refresh
              </button>

              <button
                onClick={openCreate}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-4 font-black text-white"
              >
                <Plus size={18} />
                Add News
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-cyan-100 bg-white shadow-2xl shadow-slate-200/80">
          <div className="hidden grid-cols-12 bg-slate-950 px-6 py-5 text-sm font-black uppercase tracking-wide text-white lg:grid">
            <div className="col-span-4">News</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2">Author</div>
            <div>Status</div>
            <div>Featured</div>
            <div>Date</div>
            <div className="text-center">Actions</div>
          </div>

          {loading ? (
            <div className="p-10 text-center font-black text-slate-500">
              Loading news...
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="p-16 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-50 text-cyan-600">
                <Newspaper size={38} />
              </div>
              <h3 className="mt-5 text-2xl font-black text-slate-800">
                No news found
              </h3>
            </div>
          ) : (
            filteredNews.map((item) => (
              <div
                key={item.id}
                className="grid gap-5 border-b border-slate-100 p-6 transition hover:bg-cyan-50/50 lg:grid-cols-12 lg:items-center"
              >
                <div className="col-span-4 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white shadow-xl">
                    {item.image ? (
                      <img
                        src={`${API}/uploads/news/${item.image}`}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Image size={30} />
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-black capitalize text-slate-900">
                      {item.title}
                    </h3>
                    <p className="line-clamp-1 text-sm font-bold text-slate-500">
                      {item.excerpt || "No excerpt"}
                    </p>
                  </div>
                </div>

                <div className="col-span-2 font-black text-slate-800">
                  {item.category || "General"}
                </div>

                <div className="col-span-2 font-bold text-slate-600">
                  {item.author || "GIU Admin"}
                </div>

                <div>
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-black ${
                      item.status === "published"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div>
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-black ${
                      Number(item.featured) === 1
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {Number(item.featured) === 1 ? "Yes" : "No"}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-bold text-slate-500">
                  <CalendarDays size={16} />
                  {item.created_at?.slice(0, 10)}
                </div>

                <div className="flex items-center justify-center gap-2">
                  <ActionButton
                    icon={Eye}
                    color="blue"
                    onClick={() => setSelectedNews(item)}
                  />
                  <ActionButton
                    icon={Edit}
                    color="emerald"
                    onClick={() => openEdit(item)}
                  />
                  <ActionButton
                    icon={Trash2}
                    color="red"
                    onClick={() => deleteNews(item.id)}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {selectedNews && (
          <Modal title="News Details" onClose={() => setSelectedNews(null)}>
            <div className="mb-6 rounded-3xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] p-5 text-white">
              <h3 className="text-2xl font-black">{selectedNews.title}</h3>
              <p className="font-semibold text-white/80">
                {selectedNews.category || "General"}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Info label="Title" value={selectedNews.title} />
              <Info label="Slug" value={selectedNews.slug} />
              <Info label="Category" value={selectedNews.category} />
              <Info label="Author" value={selectedNews.author} />
              <Info label="Status" value={selectedNews.status} />
              <Info
                label="Featured"
                value={Number(selectedNews.featured) === 1 ? "Yes" : "No"}
              />
            </div>

            <div className="mt-4">
              <Info label="Excerpt" value={selectedNews.excerpt} />
            </div>

            <div className="mt-4">
              <Info label="Content" value={selectedNews.content} />
            </div>
          </Modal>
        )}

        {showModal && (
          <Modal
            title={editingNews ? "Edit News" : "Add News"}
            onClose={() => {
              setShowModal(false);
              setEditingNews(null);
              setForm(emptyForm);
            }}
          >
            <form onSubmit={saveNews} className="grid gap-6">
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Title"
                  value={form.title}
                  onChange={(v) => setForm({ ...form, title: v })}
                  required
                />

                <Input
                  label="Slug"
                  value={form.slug}
                  onChange={(v) => setForm({ ...form, slug: v })}
                  placeholder="Leave empty to auto-generate"
                />

                <Input
                  label="Category"
                  value={form.category}
                  onChange={(v) => setForm({ ...form, category: v })}
                />

                <Input
                  label="Author"
                  value={form.author}
                  onChange={(v) => setForm({ ...form, author: v })}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-slate-700">
                  News Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setForm({ ...form, image: e.target.files[0] })
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
                />
              </div>

              <textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Short excerpt..."
                className="min-h-[100px] rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
              />

              <textarea
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Full news content..."
                className="min-h-[180px] rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
              />

              <div className="grid gap-5 md:grid-cols-2">
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
                >
                  <option value="published">published</option>
                  <option value="draft">draft</option>
                </select>

                <select
                  value={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: Number(e.target.value) })
                  }
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
                >
                  <option value={0}>Not Featured</option>
                  <option value={1}>Featured</option>
                </select>
              </div>

              <button className="rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-4 font-black text-white">
                {editingNews ? "Update News" : "Save News"}
              </button>
            </form>
          </Modal>
        )}
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-[2rem] border border-cyan-100 bg-white p-6 shadow-xl shadow-slate-200/70">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white">
        <Icon size={26} />
      </div>
      <h3 className="mt-6 text-4xl font-black text-[#064E3B]">{value}</h3>
      <p className="mt-1 font-black text-slate-600">{title}</p>
    </div>
  );
}

function ActionButton({ icon: Icon, color, onClick }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700 hover:bg-blue-200",
    emerald: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
    red: "bg-red-100 text-red-600 hover:bg-red-200",
  };

  return (
    <button
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-2xl transition hover:-translate-y-0.5 ${colors[color]}`}
    >
      <Icon size={18} />
    </button>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
      <div className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl" />

        <div className="relative flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-7 py-6 text-white">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-white/70">
              GIU NEWS CMS
            </p>
            <h2 className="mt-1 text-3xl font-black">{title}</h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-2xl bg-white/15 p-3 text-white transition hover:bg-white hover:text-[#065F46]"
          >
            <X />
          </button>
        </div>

        <div className="relative max-h-[72vh] overflow-y-auto p-7">
          {children}
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
      <p className="text-xs font-black uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-1 break-words font-black text-slate-900">
        {value || "N/A"}
      </p>
    </div>
  );
}

function Input({ label, value, onChange, placeholder, required }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700">
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
      />
    </div>
  );
}