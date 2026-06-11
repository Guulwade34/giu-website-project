import { useEffect, useState } from "react";
import {
  BookOpen,
  Edit,
  ImagePlus,
  Plus,
  Save,
  Search,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import api from "../../services/api";
import AdminLayout from "../layout/AdminLayout";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  title_en: "",
  title_so: "",
  title_ar: "",
  faculty_en: "",
  faculty_so: "",
  faculty_ar: "",
  description_en: "",
  description_so: "",
  description_ar: "",
  duration_en: "",
  duration_so: "",
  duration_ar: "",
  fee_en: "",
  fee_so: "",
  fee_ar: "",
  status: "active",
  image: null,
};

export default function Programs() {
  const [programs, setPrograms] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editingProgram, setEditingProgram] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeLang, setActiveLang] = useState("en");
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState("");

  const loadPrograms = async () => {
    try {
      const [programRes, facultyRes] = await Promise.all([
        api.get("/programs/list.php"),
        fetch(`${API_URL}/faculties/list.php`).then((res) => res.json()),
      ]);

      if (programRes.data.success) setPrograms(programRes.data.data || []);
      if (facultyRes.success) setFaculties(facultyRes.data || []);
    } catch (err) {
      console.log("PROGRAM/FACULTY LOAD ERROR:", err.response?.data || err);
    }
  };

  useEffect(() => {
    loadPrograms();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setPreview("");
    setEditingProgram(null);
    setActiveLang("en");
  };

  const openCreateModal = () => {
    resetForm();
    setOpenModal(true);
  };

  const openEditModal = (program) => {
    setEditingProgram(program);

    setForm({
      title_en: program.title_en || program.title || "",
      title_so: program.title_so || "",
      title_ar: program.title_ar || "",
      faculty_en: program.faculty_en || program.faculty || "",
      faculty_so: program.faculty_so || "",
      faculty_ar: program.faculty_ar || "",
      description_en: program.description_en || program.description || "",
      description_so: program.description_so || "",
      description_ar: program.description_ar || "",
      duration_en: program.duration_en || program.duration || "",
      duration_so: program.duration_so || "",
      duration_ar: program.duration_ar || "",
      fee_en: program.fee_en || "",
      fee_so: program.fee_so || "",
      fee_ar: program.fee_ar || "",
      status: program.status || "active",
      image: null,
    });

    setPreview(program.image ? `${API_URL}/uploads/programs/${program.image}` : "");
    setOpenModal(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files?.[0];
      setForm({ ...form, image: file || null });

      if (file) setPreview(URL.createObjectURL(file));
      return;
    }

    setForm({ ...form, [name]: value });
  };

  const handleFacultySelect = (facultyName) => {
    const selected = faculties.find((f) => f.name === facultyName);

    setForm({
      ...form,
      faculty_en: selected?.name || facultyName,
      faculty_so: selected?.name_so || selected?.name || facultyName,
      faculty_ar: selected?.name_ar || selected?.name || facultyName,
    });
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

      if (editingProgram) {
        formData.append("id", editingProgram.id);
      }

      const url = editingProgram
        ? "/programs/update.php"
        : "/programs/create.php";

      const res = await api.post(url, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        resetForm();
        setOpenModal(false);
        loadPrograms();
      } else {
        alert(res.data.message || "Failed to save program");
      }
    } catch (err) {
      console.log("PROGRAM SAVE ERROR:", err.response?.data || err);
      alert(err.response?.data?.message || err.message || "Failed to save program");
    } finally {
      setLoading(false);
    }
  };

  const deleteProgram = async (program) => {
    if (!window.confirm("Delete this program?")) return;

    try {
      const res = await api.post(
        "/programs/delete.php",
        { id: program.id },
        { withCredentials: true }
      );

      if (res.data.success) loadPrograms();
      else alert(res.data.message || "Failed to delete program");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete program");
    }
  };

  const filteredPrograms = programs.filter((item) =>
    `${item.title_en || item.title} ${item.faculty_en || item.faculty} ${
      item.duration_en || item.duration
    } ${item.description_en || item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AdminLayout
      title="Programs Management"
      subtitle="Manage multilingual academic programs from database."
    >
      <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white shadow-2xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
              <BookOpen size={16} />
              Academic CMS
            </span>

            <h2 className="mt-5 text-4xl font-black">
              Manage Academic Programs
            </h2>

            <p className="mt-3 max-w-2xl text-white/85">
              Add and update English, Somali, and Arabic program content.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#065F46] shadow-xl transition hover:scale-105"
          >
            <Plus size={18} />
            Add Program
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-[2rem] bg-white p-5 shadow-xl md:flex-row md:items-center">
        <div>
          <h3 className="text-2xl font-black text-[#065F46]">Programs List</h3>
          <p className="font-semibold text-slate-500">
            Total programs: {programs.length} • Faculties: {faculties.length}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full bg-slate-100 px-5 py-3">
          <Search size={18} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search programs..."
            className="bg-transparent outline-none"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {filteredPrograms.map((program) => (
          <div
            key={program.id}
            className="group overflow-hidden rounded-[2.2rem] bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="relative h-56 bg-slate-100">
              {program.image ? (
                <img
                  src={`${API_URL}/uploads/programs/${program.image}`}
                  alt={program.title_en || program.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-50 to-emerald-50">
                  <BookOpen size={52} className="text-[#0CACEF]" />
                </div>
              )}

              <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-black text-[#065F46] shadow">
                {program.status || "active"}
              </span>
            </div>

            <div className="p-6">
              <p className="text-sm font-black uppercase tracking-wide text-[#0CACEF]">
                {program.faculty_en || program.faculty || "General Faculty"}
              </p>

              <h3 className="mt-2 text-2xl font-black text-slate-900">
                {program.title_en || program.title}
              </h3>

              <p className="mt-2 font-semibold text-slate-500">
                Duration: {program.duration_en || program.duration || "Not specified"}
              </p>

              <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                {program.description_en || program.description || "No description provided."}
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => openEditModal(program)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cyan-50 px-4 py-3 font-black text-[#0CACEF] transition hover:bg-[#0CACEF] hover:text-white"
                >
                  <Edit size={17} />
                  Edit
                </button>

                <button
                  onClick={() => deleteProgram(program)}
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
                {editingProgram ? "Edit Program" : "Add New Program"}
              </h2>
              <p className="mt-2 text-white/85">
                Select a faculty and fill the program information in English, Somali, and Arabic.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-8">
              <div className="rounded-[2rem] border border-emerald-100 bg-emerald-50 p-6">
                <h3 className="mb-4 text-xl font-black text-[#065F46]">
                  Select Parent Faculty
                </h3>

                <select
                  value={form.faculty_en}
                  onChange={(e) => handleFacultySelect(e.target.value)}
                  required
                  className="w-full rounded-2xl border border-emerald-200 bg-white px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
                >
                  <option value="">Choose faculty...</option>

                  {faculties.map((faculty) => (
                    <option key={faculty.id} value={faculty.name}>
                      {faculty.name}
                    </option>
                  ))}
                </select>

                <p className="mt-3 text-sm font-semibold text-slate-500">
                  This automatically connects the program to its public faculty page.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  ["en", "English"],
                  ["so", "Somali"],
                  ["ar", "Arabic"],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveLang(key)}
                    className={`rounded-full px-6 py-3 font-black transition ${
                      activeLang === key
                        ? "bg-[#0CACEF] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <LanguageFields
                lang={activeLang}
                form={form}
                handleChange={handleChange}
              />

              <div className="grid gap-5 md:grid-cols-2">
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>

                <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50 px-5 py-4 font-black text-[#075985]">
                  <UploadCloud className="text-[#0CACEF]" size={24} />
                  Upload Program Image
                  <input
                    type="file"
                    name="image"
                    onChange={handleChange}
                    accept=".jpg,.jpeg,.png"
                    className="hidden"
                  />
                </label>
              </div>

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
                    {editingProgram ? "Update Program" : "Save Program"}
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

function LanguageFields({ lang, form, handleChange }) {
  const labels = {
    en: "English",
    so: "Somali",
    ar: "Arabic",
  };

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
      <h3 className="mb-5 text-xl font-black text-[#065F46]">
        {labels[lang]} Content
      </h3>

      <input
        name={`title_${lang}`}
        value={form[`title_${lang}`]}
        onChange={handleChange}
        placeholder={`Program Title (${labels[lang]})`}
        required={lang === "en"}
        className="mb-4 w-full rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
      />

      <div className="mb-4 grid gap-5 md:grid-cols-2">
        <input
          name={`duration_${lang}`}
          value={form[`duration_${lang}`]}
          onChange={handleChange}
          placeholder={`Duration (${labels[lang]})`}
          className="rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
        />

        <input
          name={`fee_${lang}`}
          value={form[`fee_${lang}`]}
          onChange={handleChange}
          placeholder={`Fee (${labels[lang]})`}
          className="rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
        />
      </div>

      <textarea
        name={`description_${lang}`}
        value={form[`description_${lang}`]}
        onChange={handleChange}
        placeholder={`Program Description (${labels[lang]})`}
        className="h-36 w-full resize-none rounded-2xl border border-slate-200 px-5 py-4 font-semibold outline-none focus:border-[#0CACEF]"
      />
    </div>
  );
}