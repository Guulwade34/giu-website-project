import { useEffect, useState } from "react";
import {
  Activity,
  Edit,
  ImagePlus,
  Plus,
  Save,
  Search,
  Star,
  Trash2,
  UploadCloud,
  Users,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  title: "",
  category: "Club",
  description: "",
  content: "",
  objectives: "",
  activities: "",
  benefits: "",
  members: "",
  status: "active",
  featured: 0,
  image: null,
};

const categories = [
  "Club",
  "Sport",
  "Leadership",
  "Community Service",
  "Success Story",
  "Facility",
  "Gallery",
];

export default function AdminStudentLife() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [openModal, setOpenModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState("");

  const loadItems = async () => {
    try {
      const res = await fetch(`${API_URL}/student-life/list.php`);
      const data = await res.json();

      if (data.success) setItems(data.data || []);
    } catch (err) {
      console.log("STUDENT LIFE LOAD ERROR:", err);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setPreview("");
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
      category: item.category || "Club",
      description: item.description || "",
      content: item.content || "",
      objectives: item.objectives || "",
      activities: item.activities || "",
      benefits: item.benefits || "",
      members: item.members || "",
      status: item.status || "active",
      featured: Number(item.featured || 0),
      image: null,
    });

    setPreview(item.image ? `${API_URL}/uploads/student-life/${item.image}` : "");
    setOpenModal(true);
  };

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;

    if (name === "image") {
      const file = files?.[0];
      setForm({ ...form, image: file || null });
      if (file) setPreview(URL.createObjectURL(file));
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
        if (key !== "image") formData.append(key, value ?? "");
      });

      if (form.image) formData.append("image", form.image);
      if (editingItem) formData.append("id", editingItem.id);

      const url = editingItem
        ? `${API_URL}/student-life/update.php`
        : `${API_URL}/student-life/create.php`;

      const res = await fetch(url, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        resetForm();
        setOpenModal(false);
        loadItems();
      } else {
        alert(data.message || "Failed to save item");
      }
    } catch (err) {
      alert(err.message || "Failed to save item");
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (item) => {
    if (!window.confirm("Delete this Student Life item?")) return;

    try {
      const res = await fetch(`${API_URL}/student-life/delete.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: item.id }),
      });

      const data = await res.json();

      if (data.success) loadItems();
      else alert(data.message || "Failed to delete item");
    } catch (err) {
      alert(err.message || "Failed to delete item");
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch = `${item.title || ""} ${item.category || ""} ${
      item.description || ""
    } ${item.content || ""}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" || item.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <AdminLayout
      title="Student Life"
      subtitle="Manage student clubs, sports, leadership, facilities, gallery and campus life."
    >
      <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white shadow-2xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
              <Users size={16} />
              Student Life CMS
            </span>

            <h2 className="mt-5 text-4xl font-black">
              Manage Campus Experience
            </h2>

            <p className="mt-3 max-w-2xl text-white/85">
              Add detailed student activities, clubs, sports, leadership,
              facilities, objectives, benefits and campus gallery content.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-xl transition hover:scale-105"
          >
            <Plus size={18} />
            Add Item
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-4">
        <StatCard icon={<Activity />} label="Total Items" value={items.length} />
        <StatCard
          icon={<Star />}
          label="Featured"
          value={items.filter((i) => Number(i.featured) === 1).length}
        />
        <StatCard
          icon={<Users />}
          label="Clubs"
          value={items.filter((i) => i.category === "Club").length}
        />
        <StatCard
          icon={<ImagePlus />}
          label="Gallery"
          value={items.filter((i) => i.category === "Gallery").length}
        />
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-[2rem] bg-white p-5 shadow-xl md:flex-row md:items-center">
        <div>
          <h3 className="text-2xl font-black text-[#065F46]">
            Student Life Items
          </h3>
          <p className="font-semibold text-slate-500">
            Total records: {items.length}
          </p>
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-full bg-slate-100 px-5 py-3 font-bold outline-none"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

          <div className="flex items-center gap-3 rounded-full bg-slate-100 px-5 py-3">
            <Search size={18} className="text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search items..."
              className="bg-transparent outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {filteredItems.length === 0 ? (
          <div className="col-span-full rounded-[2rem] bg-white p-10 text-center shadow-xl">
            <h3 className="text-2xl font-black text-[#065F46]">
              No Student Life Items Found
            </h3>
            <p className="mt-2 text-slate-500">
              Add your first club, sport, leadership member, facility, or gallery item.
            </p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-[2.2rem] bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-56 bg-slate-100">
                {item.image ? (
                  <img
                    src={`${API_URL}/uploads/student-life/${item.image}`}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-50 to-emerald-50">
                    <Users size={52} className="text-[#0CACEF]" />
                  </div>
                )}

                <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-4 py-2 text-xs font-black text-[#065F46] shadow">
                    {item.category}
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
                  {item.status || "active"}
                </p>

                <h3 className="mt-2 line-clamp-2 text-2xl font-black text-slate-900">
                  {item.title}
                </h3>

                {item.members && (
                  <p className="mt-2 font-semibold text-slate-500">
                    Members / Count: {item.members}
                  </p>
                )}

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
                    onClick={() => deleteItem(item)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-red-50 px-4 py-3 font-black text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {openModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2.5rem] bg-white shadow-2xl">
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
                {editingItem ? "Edit Student Life Item" : "Add Student Life Item"}
              </h2>
              <p className="mt-2 text-white/85">
                Fill item information, long content, objectives, activities, benefits and image.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Title"
                  required
                />

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
                >
                  {categories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>

                <Input
                  name="members"
                  value={form.members}
                  onChange={handleChange}
                  placeholder="Members / Count / Position"
                />

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Short Description"
                className="h-28 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
              />

              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                placeholder="Full Overview Content"
                className="h-44 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
              />

              <div className="grid gap-5 md:grid-cols-3">
                <textarea
                  name="objectives"
                  value={form.objectives}
                  onChange={handleChange}
                  placeholder="Objectives - each one on a new line"
                  className="h-36 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
                />

                <textarea
                  name="activities"
                  value={form.activities}
                  onChange={handleChange}
                  placeholder="Activities - each one on a new line"
                  className="h-36 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
                />

                <textarea
                  name="benefits"
                  value={form.benefits}
                  onChange={handleChange}
                  placeholder="Benefits - each one on a new line"
                  className="h-36 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
                />
              </div>

              <label className="flex items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4 font-black text-slate-700">
                <input
                  type="checkbox"
                  name="featured"
                  checked={Number(form.featured) === 1}
                  onChange={handleChange}
                  className="h-5 w-5"
                />
                Mark as Featured
              </label>

              <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50 px-5 py-4 font-black text-[#075985]">
                <UploadCloud className="text-[#0CACEF]" size={24} />
                Upload Image
                <input
                  type="file"
                  name="image"
                  onChange={handleChange}
                  accept=".jpg,.jpeg,.png,.webp"
                  className="hidden"
                />
              </label>

              {preview ? (
                <img
                  src={preview}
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
                    {editingItem ? "Update Item" : "Save Item"}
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