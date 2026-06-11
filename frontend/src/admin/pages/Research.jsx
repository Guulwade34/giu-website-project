import { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Calendar,
  Download,
  Edit,
  FileText,
  ImagePlus,
  Plus,
  Save,
  Search,
  Star,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import api from "../../services/api";
import AdminLayout from "../layout/AdminLayout";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  title: "",
  slug: "",
  description: "",
  content: "",
  author: "",
  category: "",
  department: "",
  keywords: "",
  published_date: "",
  featured: 0,
  status: "published",
  image: null,
  pdf_file: null,
};

export default function AdminResearch() {
  const [research, setResearch] = useState([]);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [imagePreview, setImagePreview] = useState("");

 const loadResearch = async () => {
  try {
    const res = await fetch("https://giuwebsite.infinityfreeapp.com/giu-api/research/list.php");
    const data = await res.json();

    if (data.success) {
      setResearch(data.data || []);
    }
  } catch (err) {
    console.log("RESEARCH LOAD ERROR:", err);
  }
};

  useEffect(() => {
    loadResearch();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setImagePreview("");
    setEditingItem(null);
  };

  const openCreateModal = () => {
    resetForm();
    setOpenModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);

    setForm({
      title: item.title || "",
      slug: item.slug || "",
      description: item.description || "",
      content: item.content || "",
      author: item.author || "",
      category: item.category || "",
      department: item.department || "",
      keywords: item.keywords || "",
      published_date: item.published_date || "",
      featured: Number(item.featured || 0),
      status: item.status || "published",
      image: null,
      pdf_file: null,
    });

    setImagePreview(
      item.image ? `${API_URL}/uploads/research/images/${item.image}` : ""
    );

    setOpenModal(true);
  };

  const createSlug = (value) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;

    if (name === "title") {
      setForm({
        ...form,
        title: value,
        slug: form.slug ? form.slug : createSlug(value),
      });
      return;
    }

    if (name === "image") {
      const file = files?.[0];
      setForm({ ...form, image: file || null });
      if (file) setImagePreview(URL.createObjectURL(file));
      return;
    }

    if (name === "pdf_file") {
      const file = files?.[0];
      setForm({ ...form, pdf_file: file || null });
      return;
    }

    if (type === "checkbox") {
      setForm({ ...form, [name]: checked ? 1 : 0 });
      return;
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (key !== "image" && key !== "pdf_file") {
          formData.append(key, value ?? "");
        }
      });

      if (form.image) formData.append("image", form.image);
      if (form.pdf_file) formData.append("pdf_file", form.pdf_file);
      if (editingItem) formData.append("id", editingItem.id);

      const url = editingItem
        ? "/research/update.php"
        : "/research/create.php";

      const res = await api.post(url, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        resetForm();
        setOpenModal(false);
        loadResearch();
      } else {
        alert(res.data.message || "Failed to save research");
      }
    } catch (err) {
      console.log("RESEARCH SAVE ERROR:", err.response?.data || err);
      alert(err.response?.data?.message || err.message || "Failed to save research");
    } finally {
      setLoading(false);
    }
  };

  const deleteResearch = async (item) => {
    if (!window.confirm("Delete this research?")) return;

    try {
      const res = await api.post(
        "/research/delete.php",
        { id: item.id },
        { withCredentials: true }
      );

      if (res.data.success) loadResearch();
      else alert(res.data.message || "Failed to delete research");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete research");
    }
  };

  const filteredResearch = research.filter((item) =>
    `${item.title || ""} ${item.author || ""} ${item.category || ""} ${
      item.department || ""
    } ${item.keywords || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AdminLayout
      title="Research Management"
      subtitle="Manage GIU academic publications, papers, and research projects."
    >
      <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white shadow-2xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
              <BookOpen size={16} />
              Research CMS
            </span>

            <h2 className="mt-5 text-4xl font-black">
              Manage Academic Research
            </h2>

            <p className="mt-3 max-w-2xl text-white/85">
              Add publications, upload PDFs, manage featured research, and publish GIU research content.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-xl transition hover:scale-105"
          >
            <Plus size={18} />
            Add Research
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-4">
        <StatCard icon={<FileText />} label="Total Research" value={research.length} />
        <StatCard
          icon={<Star />}
          label="Featured"
          value={research.filter((r) => Number(r.featured) === 1).length}
        />
        <StatCard
          icon={<Award />}
          label="Published"
          value={research.filter((r) => r.status === "published").length}
        />
        <StatCard
          icon={<Calendar />}
          label="Drafts"
          value={research.filter((r) => r.status === "draft").length}
        />
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-[2rem] bg-white p-5 shadow-xl md:flex-row md:items-center">
        <div>
          <h3 className="text-2xl font-black text-[#065F46]">
            Research Publications
          </h3>
          <p className="font-semibold text-slate-500">
            Total records: {research.length}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full bg-slate-100 px-5 py-3">
          <Search size={18} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search research..."
            className="bg-transparent outline-none"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {filteredResearch.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-[2.2rem] bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="relative h-56 bg-slate-100">
              {item.image ? (
                <img
                  src={`${API_URL}/uploads/research/images/${item.image}`}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-50 to-emerald-50">
                  <BookOpen size={52} className="text-[#0CACEF]" />
                </div>
              )}

              <div className="absolute left-5 top-5 flex gap-2">
                <span className="rounded-full bg-white px-4 py-2 text-xs font-black text-[#065F46] shadow">
                  {item.status || "published"}
                </span>

                {Number(item.featured) === 1 && (
                  <span className="rounded-full bg-amber-400 px-4 py-2 text-xs font-black text-white shadow">
                    Featured
                  </span>
                )}
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm font-black uppercase tracking-wide text-[#0CACEF]">
                {item.category || "Research"}
              </p>

              <h3 className="mt-2 line-clamp-2 text-2xl font-black text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 font-semibold text-slate-500">
                {item.author || "GIU Research Office"} •{" "}
                {item.published_date || "No date"}
              </p>

              <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                {item.description || "No description provided."}
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => openEditModal(item)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cyan-50 px-4 py-3 font-black text-[#0CACEF] transition hover:bg-[#0CACEF] hover:text-white"
                >
                  <Edit size={17} />
                  Edit
                </button>

                <button
                  onClick={() => deleteResearch(item)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-red-50 px-4 py-3 font-black text-red-600 transition hover:bg-red-600 hover:text-white"
                >
                  <Trash2 size={17} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {openModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-[2.5rem] bg-white shadow-2xl">
            <button
              onClick={() => {
                setOpenModal(false);
                resetForm();
              }}
              className="absolute right-5 top-5 z-10 rounded-full bg-slate-100 p-3 text-slate-700 transition hover:bg-red-50 hover:text-red-600"
            >
              <X size={20} />
            </button>

            <div className="bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white">
              <h2 className="text-3xl font-black">
                {editingItem ? "Edit Research" : "Add New Research"}
              </h2>
              <p className="mt-2 text-white/85">
                Fill publication details, upload cover image and PDF document.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Research Title"
                  required
                />

                <Input
                  name="slug"
                  value={form.slug}
                  onChange={handleChange}
                  placeholder="Slug"
                />

                <Input
                  name="author"
                  value={form.author}
                  onChange={handleChange}
                  placeholder="Author"
                />

                <Input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Category"
                />

                <Input
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  placeholder="Department"
                />

                <Input
                  name="published_date"
                  type="date"
                  value={form.published_date}
                  onChange={handleChange}
                />
              </div>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Short Description / Abstract"
                className="h-32 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
              />

              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                placeholder="Full Research Content"
                className="h-48 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
              />

              <Input
                name="keywords"
                value={form.keywords}
                onChange={handleChange}
                placeholder="Keywords e.g. AI, Education, Innovation"
              />

              <div className="grid gap-5 md:grid-cols-2">
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>

                <label className="flex items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4 font-black text-slate-700">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={Number(form.featured) === 1}
                    onChange={handleChange}
                    className="h-5 w-5"
                  />
                  Mark as Featured Research
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50 px-5 py-4 font-black text-[#075985]">
                  <UploadCloud className="text-[#0CACEF]" size={24} />
                  Upload Cover Image
                  <input
                    type="file"
                    name="image"
                    onChange={handleChange}
                    accept=".jpg,.jpeg,.png,.webp"
                    className="hidden"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-red-200 bg-red-50 px-5 py-4 font-black text-red-600">
                  <Download size={24} />
                  Upload PDF File
                  <input
                    type="file"
                    name="pdf_file"
                    onChange={handleChange}
                    accept=".pdf"
                    className="hidden"
                  />
                </label>
              </div>

              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="h-64 w-full rounded-2xl object-cover"
                />
              ) : (
                <div className="flex h-40 items-center justify-center rounded-2xl bg-slate-50">
                  <ImagePlus size={40} className="text-slate-300" />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] py-4 font-black text-white shadow-lg transition hover:scale-105 disabled:opacity-60"
              >
                {loading ? (
                  "Saving..."
                ) : (
                  <>
                    <Save size={18} />
                    {editingItem ? "Update Research" : "Save Research"}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-[#0CACEF]">
        {icon}
      </div>
      <h3 className="mt-5 text-3xl font-black text-[#065F46]">{value}</h3>
      <p className="font-bold text-slate-500">{label}</p>
    </div>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className="w-full rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
    />
  );
}