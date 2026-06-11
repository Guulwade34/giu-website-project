import { useEffect, useState } from "react";
import {
  Building2,
  Edit,
  Eye,
  ImagePlus,
  Plus,
  Save,
  Search,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  name: "",
  icon: "GraduationCap",
  description: "",
  vision: "",
  mission: "",
  core_values: "",
  career_opportunities: "",
  status: "active",
  sort_order: "0",
  image: null,
};

export default function Faculties() {
  const [faculties, setFaculties] = useState([]);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [viewFaculty, setViewFaculty] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState("");

  const loadFaculties = async () => {
    try {
      const res = await fetch(`${API_URL}/faculties/list.php`);
      const data = await res.json();

      if (data.success) {
        setFaculties(data.data || []);
      }
    } catch (err) {
      console.log("FACULTIES LOAD ERROR:", err);
    }
  };

  useEffect(() => {
    loadFaculties();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setPreview("");
    setEditingFaculty(null);
  };

  const openCreateModal = () => {
    resetForm();
    setOpenModal(true);
  };

  const openEditModal = (faculty) => {
    setEditingFaculty(faculty);

    setForm({
      name: faculty.name || "",
      icon: faculty.icon || "GraduationCap",
      description: faculty.description || "",
      vision: faculty.vision || "",
      mission: faculty.mission || "",
      core_values: faculty.core_values || "",
      career_opportunities: faculty.career_opportunities || "",
      status: faculty.status || "active",
      sort_order: faculty.sort_order || "0",
      image: null,
    });

    setPreview(
      faculty.image ? `${API_URL}/uploads/faculties/${faculty.image}` : ""
    );

    setOpenModal(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files?.[0] || null;
      setForm({ ...form, image: file });

      if (file) {
        setPreview(URL.createObjectURL(file));
      }

      return;
    }

    setForm({ ...form, [name]: value });
  };

  const saveFaculty = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (key !== "image") {
          formData.append(key, value ?? "");
        }
      });

      if (form.image) {
        formData.append("image", form.image);
      }

      if (editingFaculty) {
        formData.append("id", editingFaculty.id);
        formData.append("old_image", editingFaculty.image || "");
      }

      const url = editingFaculty
        ? `${API_URL}/faculties/update.php`
        : `${API_URL}/faculties/create.php`;

      const res = await fetch(url, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        resetForm();
        setOpenModal(false);
        loadFaculties();
      } else {
        alert(data.message || "Failed to save faculty");
      }
    } catch (err) {
      console.log("FACULTY SAVE ERROR:", err);
      alert("Failed to save faculty");
    } finally {
      setLoading(false);
    }
  };

  const deleteFaculty = async (faculty) => {
    if (!window.confirm(`Delete ${faculty.name}?`)) return;

    try {
      const res = await fetch(`${API_URL}/faculties/delete.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: faculty.id }),
      });

      const data = await res.json();

      if (data.success) {
        loadFaculties();
      } else {
        alert(data.message || "Failed to delete faculty");
      }
    } catch (err) {
      console.log("FACULTY DELETE ERROR:", err);
      alert("Failed to delete faculty");
    }
  };

  const filteredFaculties = faculties.filter((faculty) =>
    `${faculty.name} ${faculty.description} ${faculty.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AdminLayout
      title="Faculties Management"
      subtitle="Manage university faculties, descriptions, images, and public faculty pages."
    >
      <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white shadow-2xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
              <Building2 size={16} />
              Academic CMS
            </span>

            <h2 className="mt-5 text-4xl font-black">
              Manage University Faculties
            </h2>

            <p className="mt-3 max-w-2xl text-white/85">
              Add, edit, and control faculty information shown on the public
              website.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-xl transition hover:scale-105"
          >
            <Plus size={18} />
            Add Faculty
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-[2rem] bg-white p-5 shadow-xl md:flex-row md:items-center">
        <div>
          <h3 className="text-2xl font-black text-[#065F46]">
            Faculties List
          </h3>
          <p className="font-semibold text-slate-500">
            Total faculties: {faculties.length}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full bg-slate-100 px-5 py-3">
          <Search size={18} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search faculties..."
            className="bg-transparent outline-none"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {filteredFaculties.map((faculty) => (
          <div
            key={faculty.id}
            className="group overflow-hidden rounded-[2.2rem] bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="relative h-56 bg-slate-100">
              {faculty.image ? (
                <img
                  src={`${API_URL}/uploads/faculties/${faculty.image}`}
                  alt={faculty.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-50 to-emerald-50">
                  <Building2 size={56} className="text-[#0CACEF]" />
                </div>
              )}

              <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-black text-[#065F46] shadow">
                {faculty.status || "active"}
              </span>

              <span className="absolute right-5 top-5 rounded-full bg-[#0CACEF] px-4 py-2 text-xs font-black text-white shadow">
                #{faculty.sort_order || 0}
              </span>
            </div>

            <div className="p-6">
              <p className="text-sm font-black uppercase tracking-wide text-[#0CACEF]">
                {faculty.slug}
              </p>

              <h3 className="mt-2 text-2xl font-black text-slate-900">
                {faculty.name}
              </h3>

              <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                {faculty.description || "No description provided."}
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setViewFaculty(faculty)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-3 font-black text-slate-700 transition hover:bg-slate-900 hover:text-white"
                >
                  <Eye size={17} />
                  View
                </button>

                <button
                  onClick={() => openEditModal(faculty)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cyan-50 px-4 py-3 font-black text-[#0CACEF] transition hover:bg-[#0CACEF] hover:text-white"
                >
                  <Edit size={17} />
                  Edit
                </button>

                <button
                  onClick={() => deleteFaculty(faculty)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-red-50 px-4 py-3 font-black text-red-600 transition hover:bg-red-600 hover:text-white"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </div>
        ))}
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
                {editingFaculty ? "Edit Faculty" : "Add New Faculty"}
              </h2>
              <p className="mt-2 text-white/85">
                This content controls the public faculty detail page.
              </p>
            </div>

            <form onSubmit={saveFaculty} className="space-y-6 p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Faculty Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Faculty of Computer Science"
                />

                <Input
                  label="Icon Name"
                  name="icon"
                  value={form.icon}
                  onChange={handleChange}
                  placeholder="GraduationCap"
                />

                <Input
                  label="Sort Order"
                  name="sort_order"
                  value={form.sort_order}
                  onChange={handleChange}
                  type="number"
                  placeholder="1"
                />

                <div>
                  <label className="mb-2 block font-black text-slate-700">
                    Status
                  </label>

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
              </div>

              <Textarea
                label="Description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Short faculty description..."
              />

              <div className="grid gap-5 md:grid-cols-2">
                <Textarea
                  label="Vision"
                  name="vision"
                  value={form.vision}
                  onChange={handleChange}
                  placeholder="Faculty vision..."
                />

                <Textarea
                  label="Mission"
                  name="mission"
                  value={form.mission}
                  onChange={handleChange}
                  placeholder="Faculty mission..."
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <Textarea
                  label="Core Values"
                  name="core_values"
                  value={form.core_values}
                  onChange={handleChange}
                  placeholder="Innovation, Integrity, Excellence..."
                />

                <Textarea
                  label="Career Opportunities"
                  name="career_opportunities"
                  value={form.career_opportunities}
                  onChange={handleChange}
                  placeholder="Software Developer, IT Officer, Data Analyst..."
                />
              </div>

              <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50 px-5 py-5 font-black text-[#075985]">
                <UploadCloud className="text-[#0CACEF]" size={24} />
                Upload Faculty Image / Background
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
                  className="h-72 w-full rounded-2xl object-cover"
                />
              ) : (
                <div className="flex h-44 items-center justify-center rounded-2xl bg-slate-50">
                  <ImagePlus size={44} className="text-slate-300" />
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
                    {editingFaculty ? "Update Faculty" : "Save Faculty"}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {viewFaculty && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 px-5 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2.5rem] bg-white p-8 shadow-2xl">
            <button
              onClick={() => setViewFaculty(null)}
              className="absolute right-5 top-5 rounded-full bg-slate-100 p-3 hover:bg-red-50 hover:text-red-600"
            >
              <X size={20} />
            </button>

            <h2 className="text-3xl font-black text-[#065F46]">
              {viewFaculty.name}
            </h2>

            <p className="mt-2 font-bold text-[#0CACEF]">
              {viewFaculty.slug}
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              {viewFaculty.description || "No description provided."}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <PreviewBox title="Vision" value={viewFaculty.vision} />
              <PreviewBox title="Mission" value={viewFaculty.mission} />
              <PreviewBox title="Core Values" value={viewFaculty.core_values} />
              <PreviewBox
                title="Career Opportunities"
                value={viewFaculty.career_opportunities}
              />
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function Input({ label, name, value, onChange, required, placeholder, type = "text" }) {
  return (
    <div>
      <label className="mb-2 block font-black text-slate-700">{label}</label>

      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
      />
    </div>
  );
}

function Textarea({ label, name, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-2 block font-black text-slate-700">{label}</label>

      <textarea
        name={name}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        className="h-32 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
      />
    </div>
  );
}

function PreviewBox({ title, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-5">
      <h4 className="font-black text-[#065F46]">{title}</h4>
      <p className="mt-2 leading-7 text-slate-600">
        {value || "Not provided"}
      </p>
    </div>
  );
}