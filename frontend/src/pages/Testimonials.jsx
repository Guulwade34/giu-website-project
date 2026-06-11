import { useEffect, useState } from "react";
import axios from "axios";
import {
  MessageSquareQuote,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
  Star,
  RefreshCw,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  full_name: "",
  position: "",
  message: "",
  rating: 5,
  status: "active",
};

export default function Testimonials() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadTestimonials = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/testimonials/list.php?status=active`);

      if (res.data?.success) {
        setItems(res.data.data || []);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load testimonials");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setImageFile(null);
    setPreview("");
  };

  const handleImage = (file) => {
    if (!file) return;

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const saveTestimonial = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key] ?? "");
      });

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const res = await axios.post(
        `${API}/testimonials/create.php`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data?.success) {
        alert("Testimonial created successfully");
        resetForm();
        loadTestimonials();
      } else {
        alert(res.data?.message || "Failed to create testimonial");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create testimonial");
    } finally {
      setSaving(false);
    }
  };

  const deleteTestimonial = async (id) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;

    try {
      const res = await axios.post(`${API}/testimonials/delete.php`, {
        id,
      });

      if (res.data?.success) {
        alert("Testimonial deleted successfully");
        loadTestimonials();
      } else {
        alert(res.data?.message || "Failed to delete testimonial");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete testimonial");
    }
  };

  if (loading) {
    return (
      <AdminLayout
        title="Testimonials"
        subtitle="Manage student testimonials and reviews."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-52 animate-pulse rounded-[2rem] bg-slate-100"
            />
          ))}
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Testimonials"
      subtitle="Create, manage and publish homepage testimonials."
    >
      <form onSubmit={saveTestimonial} className="space-y-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-7 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50" />

          <div className="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46]">
                <MessageSquareQuote size={18} />
                GIU Testimonials CMS
              </div>

              <h1 className="max-w-4xl text-4xl font-black leading-tight text-slate-950 lg:text-6xl">
                Student{" "}
                <span className="bg-gradient-to-r from-[#065F46] to-[#0CACEF] bg-clip-text text-transparent">
                  Testimonials
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-500">
                Add student reviews, ratings, photos and success stories shown
                on the public homepage.
              </p>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-[#065F46] to-[#0CACEF] p-6 text-white shadow-2xl">
              <Star size={34} />
              <h3 className="mt-5 text-2xl font-black">Reviews</h3>
              <p className="mt-2 font-bold text-white/80">
                Dynamic homepage testimonial content.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.75fr_1.25fr]">
          <Panel
            title="Student Photo"
            subtitle="Upload testimonial image."
            icon={Upload}
          >
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 text-center">
              <div className="mx-auto flex h-56 w-full items-center justify-center overflow-hidden rounded-[2rem] border bg-white shadow-xl">
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div>
                    <MessageSquareQuote
                      size={46}
                      className="mx-auto text-slate-400"
                    />
                    <p className="mt-3 font-bold text-slate-500">
                      No image selected
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex justify-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-3 font-black text-white shadow-lg">
                  <Upload size={17} />
                  Upload Image
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => handleImage(e.target.files[0])}
                  />
                </label>

                {(preview || imageFile) && (
                  <button
                    type="button"
                    onClick={() => {
                      setPreview("");
                      setImageFile(null);
                    }}
                    className="inline-flex items-center gap-2 rounded-2xl bg-red-50 px-5 py-3 font-black text-red-600"
                  >
                    <X size={17} />
                    Clear
                  </button>
                )}
              </div>
            </div>
          </Panel>

          <Panel
            title="Testimonial Content"
            subtitle="Name, role, message and rating."
            icon={MessageSquareQuote}
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Full Name"
                value={form.full_name}
                onChange={(v) => setForm({ ...form, full_name: v })}
                required
              />

              <Input
                label="Position / Program"
                value={form.position}
                onChange={(v) => setForm({ ...form, position: v })}
              />

              <Select
                label="Rating"
                value={form.rating}
                onChange={(v) => setForm({ ...form, rating: v })}
                options={[
                  [5, "5 Stars"],
                  [4, "4 Stars"],
                  [3, "3 Stars"],
                  [2, "2 Stars"],
                  [1, "1 Star"],
                ]}
              />

              <Select
                label="Status"
                value={form.status}
                onChange={(v) => setForm({ ...form, status: v })}
                options={[
                  ["active", "Active"],
                  ["inactive", "Inactive"],
                ]}
              />

              <div className="md:col-span-2">
                <Textarea
                  label="Message"
                  value={form.message}
                  onChange={(v) => setForm({ ...form, message: v })}
                  required
                />
              </div>
            </div>
          </Panel>
        </div>

        <div className="sticky bottom-5 z-20 rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-2xl backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-black text-slate-950">
                Save testimonial
              </h3>
              <p className="text-sm font-semibold text-slate-500">
                Active testimonials will appear on the public homepage.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-5 py-4 font-black text-slate-700"
              >
                <RefreshCw size={18} />
                Reset
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-7 py-4 font-black text-white shadow-xl disabled:opacity-60"
              >
                {saving ? (
                  "Saving..."
                ) : (
                  <>
                    <Plus size={18} />
                    Create Testimonial
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="mt-10">
        <h2 className="text-3xl font-black text-[#065F46]">
          Existing Testimonials
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-8 text-center">
              <MessageSquareQuote
                size={42}
                className="mx-auto text-slate-400"
              />
              <h3 className="mt-4 text-xl font-black text-slate-800">
                No testimonials found
              </h3>
              <p className="mt-2 font-semibold text-slate-500">
                Create your first testimonial above.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={
                      item.image
                        ? `${API}/uploads/testimonials/${item.image}`
                        : "https://ui-avatars.com/api/?name=" +
                          encodeURIComponent(item.full_name || "Student")
                    }
                    alt={item.full_name}
                    className="h-16 w-16 rounded-2xl object-cover"
                  />

                  <div>
                    <h3 className="text-xl font-black text-slate-950">
                      {item.full_name}
                    </h3>

                    <p className="font-bold text-[#0CACEF]">
                      {item.position}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex gap-1 text-yellow-400">
                  {Array.from({ length: Number(item.rating || 5) }).map(
                    (_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    )
                  )}
                </div>

                <p className="mt-4 line-clamp-4 leading-7 text-slate-600">
                  “{item.message}”
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span
                    className={`rounded-full px-4 py-2 text-xs font-black ${
                      item.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.status}
                  </span>

                  <button
                    type="button"
                    onClick={() => deleteTestimonial(item.id)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 font-black text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

function Panel({ title, subtitle, icon: Icon, children }) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl">
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white">
          <Icon size={23} />
        </div>

        <div>
          <h2 className="text-xl font-black text-slate-950">
            {title}
          </h2>
          <p className="mt-1 text-sm font-semibold leading-6 text-slate-500">
            {subtitle}
          </p>
        </div>
      </div>

      {children}
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  required,
  type = "text",
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100"
      />
    </div>
  );
}

function Textarea({ label, value, onChange, required }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700">
        {label}
      </label>

      <textarea
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="min-h-[140px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100"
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
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100"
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