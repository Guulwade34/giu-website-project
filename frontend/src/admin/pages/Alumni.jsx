import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Briefcase,
  CalendarDays,
  Edit,
  Eye,
  GraduationCap,
  Image as ImageIcon,
Link,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  full_name: "",
  program: "",
  graduation_year: "",
  company: "",
  position_title: "",
  bio: "",
  linkedin_url: "",
  featured: 0,
  status: "published",
  image: null,
};

export default function Alumni() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const loadAlumni = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/alumni/list.php`);

      if (res.data?.success) {
        setAlumni(res.data.data || []);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to load alumni");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlumni();
  }, []);

  const filteredAlumni = useMemo(() => {
    return alumni.filter((item) =>
      `${item.full_name || ""} ${item.program || ""} ${item.company || ""} ${
        item.position_title || ""
      }`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [alumni, search]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      full_name: item.full_name || "",
      program: item.program || "",
      graduation_year: item.graduation_year || "",
      company: item.company || "",
      position_title: item.position_title || "",
      bio: item.bio || "",
      linkedin_url: item.linkedin_url || "",
      featured: Number(item.featured || 0),
      status: item.status || "published",
      image: null,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveAlumni = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const data = new FormData();

      Object.keys(form).forEach((key) => {
        data.append(key, form[key] ?? "");
      });

      if (editing) {
        data.append("id", editing.id);
      }

      const url = editing
        ? `${API}/alumni/update.php`
        : `${API}/alumni/create.php`;

      const res = await axios.post(url, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data?.success) {
        alert(editing ? "Alumni updated successfully" : "Alumni created successfully");
        setEditing(null);
        setForm(emptyForm);
        loadAlumni();
      } else {
        alert(res.data?.message || "Failed to save alumni");
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to save alumni");
    } finally {
      setSaving(false);
    }
  };

  const deleteAlumni = async (id) => {
    if (!confirm("Delete this alumni profile?")) return;

    try {
      const res = await axios.post(`${API}/alumni/delete.php`, { id });

      if (res.data?.success) {
        loadAlumni();
      } else {
        alert(res.data?.message || "Failed to delete alumni");
      }
    } catch (error) {
      console.log(error);
      alert("Failed to delete alumni");
    }
  };

  const featuredCount = alumni.filter((item) => Number(item.featured) === 1).length;
  const publishedCount = alumni.filter((item) => item.status === "published").length;

  return (
    <AdminLayout
      title="Alumni Management"
      subtitle="Manage graduate profiles, success stories and alumni visibility."
    >
      <div className="space-y-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/70">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute -bottom-24 left-24 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-7 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46]">
                <GraduationCap size={17} />
                GIU Alumni CMS
              </div>

              <h1 className="mt-5 text-5xl font-black text-slate-950">
                Alumni{" "}
                <span className="bg-gradient-to-r from-[#065F46] to-[#0EA5E9] bg-clip-text text-transparent">
                  Management
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-slate-500">
                Add successful graduates, career stories, companies, programs,
                and featured alumni profiles.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white shadow-xl shadow-cyan-500/20 transition hover:-translate-y-1"
            >
              <Plus size={20} />
              Add Alumni
            </button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={UserRound} title="Total Alumni" value={alumni.length} />
          <StatCard icon={Star} title="Featured" value={featuredCount} />
          <StatCard icon={GraduationCap} title="Published" value={publishedCount} />
          <StatCard icon={Search} title="Filtered" value={filteredAlumni.length} />
        </div>

        <form
          onSubmit={saveAlumni}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/60"
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white shadow-xl">
              <GraduationCap size={25} />
            </div>

            <div>
              <h2 className="text-3xl font-black text-slate-950">
                {editing ? "Edit Alumni Profile" : "Add Alumni Profile"}
              </h2>

              <p className="mt-1 font-semibold text-slate-500">
                Create and manage alumni success profile information.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Input
              label="Full Name"
              value={form.full_name}
              onChange={(v) => setForm({ ...form, full_name: v })}
              required
            />

            <Input
              label="Program"
              value={form.program}
              onChange={(v) => setForm({ ...form, program: v })}
              placeholder="Computer Science"
            />

            <Input
              label="Graduation Year"
              value={form.graduation_year}
              onChange={(v) => setForm({ ...form, graduation_year: v })}
              placeholder="2026"
            />

            <Input
              label="Company / Workplace"
              value={form.company}
              onChange={(v) => setForm({ ...form, company: v })}
              placeholder="Hormuud Telecom"
            />

            <Input
              label="Position Title"
              value={form.position_title}
              onChange={(v) => setForm({ ...form, position_title: v })}
              placeholder="Software Engineer"
            />

            <Input
              label="LinkedIn URL"
              value={form.linkedin_url}
              onChange={(v) => setForm({ ...form, linkedin_url: v })}
              placeholder="https://linkedin.com/in/..."
            />

            <Select
              label="Featured"
              value={String(form.featured)}
              onChange={(v) => setForm({ ...form, featured: Number(v) })}
              options={[
                ["0", "Not Featured"],
                ["1", "Featured"],
              ]}
            />

            <Select
              label="Status"
              value={form.status}
              onChange={(v) => setForm({ ...form, status: v })}
              options={[
                ["published", "Published"],
                ["draft", "Draft"],
              ]}
            />

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-black text-slate-700">
                Alumni Image
              </label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50 p-8 transition hover:bg-cyan-100">
                <ImageIcon className="text-[#0EA5E9]" size={44} />

                <p className="mt-4 text-lg font-black text-slate-900">
                  Click to Upload Alumni Image
                </p>

                <p className="mt-1 font-semibold text-slate-500">
                  JPG, PNG supported
                </p>

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) =>
                    setForm({ ...form, image: e.target.files?.[0] || null })
                  }
                />
              </label>
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-black text-slate-700">
              Alumni Bio / Success Story
            </label>

            <textarea
              rows={5}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Write alumni success story..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold outline-none focus:ring-4 focus:ring-cyan-100"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              disabled={saving}
              className="rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white shadow-xl disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editing
                ? "Update Alumni"
                : "Save Alumni"}
            </button>

            {editing && (
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setForm(emptyForm);
                }}
                className="rounded-2xl border border-slate-200 px-7 py-4 font-black text-slate-700"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <div className="relative w-full lg:w-[430px]">
          <Search
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search alumni, program, company..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 pr-5 font-semibold outline-none shadow-sm focus:ring-4 focus:ring-cyan-100"
          />
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[360px] animate-pulse rounded-[2rem] bg-white"
              />
            ))}
          </div>
        ) : filteredAlumni.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-16 text-center shadow-xl">
            <GraduationCap size={60} className="mx-auto text-[#0EA5E9]" />
            <h2 className="mt-5 text-3xl font-black text-slate-900">
              No Alumni Found
            </h2>
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {filteredAlumni.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  {item.image ? (
                    <img
                      src={`${API}/uploads/alumni/${item.image}`}
                      alt={item.full_name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                      <UserRound size={70} />
                    </div>
                  )}

                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-black/70 px-4 py-1 text-xs font-black uppercase tracking-wide text-white backdrop-blur">
                      {item.graduation_year || "Alumni"}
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
                    {item.full_name}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 font-bold text-[#0EA5E9]">
                    <GraduationCap size={17} />
                    {item.program || "GIU Graduate"}
                  </p>

                  <p className="mt-2 flex items-center gap-2 font-semibold text-slate-600">
                    <Briefcase size={17} />
                    {item.position_title || "Professional"}{" "}
                    {item.company ? `at ${item.company}` : ""}
                  </p>

                  <p className="mt-4 line-clamp-3 leading-7 text-slate-500">
                    {item.bio || "No bio provided."}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelected(item)}
                        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 transition hover:bg-cyan-100"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() => openEdit(item)}
                        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition hover:bg-blue-100"
                      >
                        <Edit size={18} />
                      </button>

                      <button
                        onClick={() => deleteAlumni(item.id)}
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

        {selected && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm">
            <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
              <button
                onClick={() => setSelected(null)}
                className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 shadow-xl"
              >
                <X size={22} />
              </button>

              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                <div className="min-h-[420px] bg-slate-100">
                  {selected.image ? (
                    <img
                      src={`${API}/uploads/alumni/${selected.image}`}
                      alt={selected.full_name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[420px] items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                      <UserRound size={90} />
                    </div>
                  )}
                </div>

                <div className="p-8">
                  <div className="mb-4 inline-flex rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46]">
                    Class of {selected.graduation_year || "GIU"}
                  </div>

                  <h2 className="text-4xl font-black text-slate-950">
                    {selected.full_name}
                  </h2>

                  <p className="mt-3 flex items-center gap-2 text-lg font-black text-[#0EA5E9]">
                    <GraduationCap size={20} />
                    {selected.program || "GIU Graduate"}
                  </p>

                  <p className="mt-3 flex items-center gap-2 font-semibold text-slate-600">
                    <Briefcase size={18} />
                    {selected.position_title || "Professional"}{" "}
                    {selected.company ? `at ${selected.company}` : ""}
                  </p>

                  <p className="mt-6 whitespace-pre-line leading-8 text-slate-600">
                    {selected.bio || "No bio provided."}
                  </p>

                  {selected.linkedin_url && (
                    <a
                      href={selected.linkedin_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#0A66C2] px-6 py-4 font-black text-white"
                    >
                     <Link size={18} />
                      LinkedIn Profile
                    </a>
                  )}
                </div>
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
    <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white shadow-xl">
        <Icon size={28} />
      </div>

      <h3 className="mt-7 text-5xl font-black text-slate-950">{value}</h3>

      <p className="mt-1 text-lg font-black text-slate-700">{title}</p>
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
        required={required}
        placeholder={placeholder}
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
        {options.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}