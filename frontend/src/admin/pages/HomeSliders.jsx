import { useEffect, useState } from "react";
import axios from "axios";
import {
  Image,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
  Edit3,
  RefreshCw,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  id: "",
  title: "",
  subtitle: "",
  button_text: "Learn More",
  button_link: "/",
  status: "active",
  sort_order: 0,
};

export default function HomeSliders() {
  const [sliders, setSliders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSliders = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/home-sliders/list.php`);

      if (res.data?.success) {
        setSliders(res.data.data || []);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load sliders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSliders();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setImageFile(null);
    setVideoFile(null);
    setPreviewImage("");
    setEditing(false);
  };

  const handleEdit = (slider) => {
    setEditing(true);

    setForm({
      id: slider.id,
      title: slider.title || "",
      subtitle: slider.subtitle || "",
      button_text: slider.button_text || "Learn More",
      button_link: slider.button_link || "/",
      status: slider.status || "active",
      sort_order: slider.sort_order || 0,
    });

    setPreviewImage(
      slider.image
        ? `${API}/uploads/sliders/${slider.image}`
        : ""
    );

    setImageFile(null);
    setVideoFile(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleImageChange = (file) => {
    if (!file) return;

    setImageFile(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleVideoChange = (file) => {
    if (!file) return;

    setVideoFile(file);
  };

  const saveSlider = async (e) => {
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

      if (videoFile) {
        formData.append("video", videoFile);
      }

      const endpoint = editing
        ? `${API}/home-sliders/update.php`
        : `${API}/home-sliders/create.php`;

      const res = await axios.post(endpoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data?.success) {
        alert(editing ? "Slider updated successfully" : "Slider created successfully");
        resetForm();
        loadSliders();
      } else {
        alert(res.data?.message || "Failed to save slider");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save slider");
    } finally {
      setSaving(false);
    }
  };

  const deleteSlider = async (id) => {
    if (!confirm("Are you sure you want to delete this slider?")) return;

    try {
      const formData = new FormData();
      formData.append("id", id);

      const res = await axios.post(`${API}/home-sliders/delete.php`, formData);

      if (res.data?.success) {
        alert("Slider deleted successfully");
        loadSliders();
      } else {
        alert(res.data?.message || "Failed to delete slider");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete slider");
    }
  };

  if (loading) {
    return (
      <AdminLayout
        title="Homepage Sliders"
        subtitle="Manage public website hero sliders."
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
      title="Homepage Sliders"
      subtitle="Create, update and organize homepage slider content."
    >
      <form onSubmit={saveSlider} className="space-y-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-7 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50" />

          <div className="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46]">
                <Image size={18} />
                GIU Homepage Slider CMS
              </div>

              <h1 className="max-w-4xl text-4xl font-black leading-tight text-slate-950 lg:text-6xl">
                Slider{" "}
                <span className="bg-gradient-to-r from-[#065F46] to-[#0CACEF] bg-clip-text text-transparent">
                  Management
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-500">
                Manage homepage images, videos, titles, buttons and visibility
                without touching code.
              </p>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-[#065F46] to-[#0CACEF] p-6 text-white shadow-2xl">
              <Upload size={34} />
              <h3 className="mt-5 text-2xl font-black">
                {editing ? "Edit Slide" : "New Slide"}
              </h3>
              <p className="mt-2 font-bold text-white/80">
                Upload image or video content for homepage.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-8">
            <Panel title="Media Upload" subtitle="Upload image or video." icon={Upload}>
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 text-center">
                <div className="mx-auto flex h-56 w-full items-center justify-center overflow-hidden rounded-[2rem] border bg-white shadow-xl">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt="Slider Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-center">
                      <Image size={46} className="mx-auto text-slate-400" />
                      <p className="mt-3 font-bold text-slate-500">
                        No image selected
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-3 font-black text-white shadow-lg">
                    <Upload size={17} />
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => handleImageChange(e.target.files[0])}
                    />
                  </label>

                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-black text-white shadow-lg">
                    <Upload size={17} />
                    Upload Video
                    <input
                      type="file"
                      accept="video/*"
                      hidden
                      onChange={(e) => handleVideoChange(e.target.files[0])}
                    />
                  </label>

                  {(imageFile || videoFile || editing) && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 rounded-2xl bg-red-50 px-5 py-3 font-black text-red-600"
                    >
                      <X size={17} />
                      Clear
                    </button>
                  )}
                </div>

                {videoFile && (
                  <p className="mt-4 text-sm font-bold text-slate-600">
                    Video selected: {videoFile.name}
                  </p>
                )}
              </div>
            </Panel>
          </div>

          <div className="space-y-8">
            <Panel title="Slider Content" subtitle="Title, subtitle, button and order." icon={Edit3}>
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Title"
                  value={form.title}
                  onChange={(v) => setForm({ ...form, title: v })}
                  required
                />

                <Input
                  label="Button Text"
                  value={form.button_text}
                  onChange={(v) => setForm({ ...form, button_text: v })}
                />

                <Input
                  label="Button Link"
                  value={form.button_link}
                  onChange={(v) => setForm({ ...form, button_link: v })}
                />

                <Input
                  label="Sort Order"
                  type="number"
                  value={form.sort_order}
                  onChange={(v) => setForm({ ...form, sort_order: v })}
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
                    label="Subtitle"
                    value={form.subtitle}
                    onChange={(v) => setForm({ ...form, subtitle: v })}
                  />
                </div>
              </div>
            </Panel>

            <div className="sticky bottom-5 z-20 rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-2xl backdrop-blur">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-black text-slate-950">
                    {editing ? "Update slider" : "Create slider"}
                  </h3>
                  <p className="text-sm font-semibold text-slate-500">
                    Slider will appear on the public homepage if active.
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
                        {editing ? <Save size={18} /> : <Plus size={18} />}
                        {editing ? "Update Slider" : "Create Slider"}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      <div className="mt-10">
        <h2 className="text-3xl font-black text-[#065F46]">
          Existing Sliders
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {sliders.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-8 text-center">
              <Image size={42} className="mx-auto text-slate-400" />
              <h3 className="mt-4 text-xl font-black text-slate-800">
                No sliders found
              </h3>
              <p className="mt-2 font-semibold text-slate-500">
                Create your first homepage slider above.
              </p>
            </div>
          ) : (
            sliders.map((slider) => (
              <div
                key={slider.id}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl"
              >
                <div className="relative h-56 bg-slate-100">
                  {slider.image ? (
                    <img
                      src={`${API}/uploads/sliders/${slider.image}`}
                      alt={slider.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      <Image size={42} />
                    </div>
                  )}

                  <span
                    className={`absolute right-4 top-4 rounded-full px-4 py-2 text-xs font-black text-white ${
                      slider.status === "active"
                        ? "bg-emerald-500"
                        : "bg-slate-500"
                    }`}
                  >
                    {slider.status}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-black uppercase tracking-wide text-[#0CACEF]">
                    Order #{slider.sort_order}
                  </p>

                  <h3 className="mt-2 text-xl font-black text-slate-950">
                    {slider.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 font-semibold leading-7 text-slate-500">
                    {slider.subtitle}
                  </p>

                  <div className="mt-5 flex gap-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(slider)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 font-black text-slate-700 transition hover:bg-[#0CACEF] hover:text-white"
                    >
                      <Edit3 size={17} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteSlider(slider.id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-3 font-black text-red-600 transition hover:bg-red-600 hover:text-white"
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
  placeholder,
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
        placeholder={placeholder ?? ""}
        required={required}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100"
      />
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder }) {
  return (
    <div>
      {label && (
        <label className="mb-2 block text-sm font-black text-slate-700">
          {label}
        </label>
      )}

      <textarea
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? ""}
        className="min-h-[130px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100"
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