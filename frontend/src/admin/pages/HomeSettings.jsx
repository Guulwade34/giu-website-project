import { useEffect, useState } from "react";
import axios from "axios";
import {
  Save,
  RefreshCw,
  Home,
  BarChart3,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  hero_badge: "",
  hero_title: "",
  hero_text: "",
  hero_primary_button: "",
  hero_primary_link: "",
  hero_secondary_button: "",
  hero_secondary_link: "",
  students_count: 0,
  programs_count: 0,
  lecturers_count: 0,
  faculties_count: 0,
  faculties_title: "",
  faculties_subtitle: "",
  faculty_1_title: "",
  faculty_1_desc: "",
  faculty_2_title: "",
  faculty_2_desc: "",
  faculty_3_title: "",
  faculty_3_desc: "",
  cta_title: "",
  cta_text: "",
  cta_button: "",
  cta_link: "",
};

export default function HomeSettings() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/home-settings/get.php`);

      if (res.data?.success && res.data.data) {
        setForm({
          ...emptyForm,
          ...res.data.data,
        });
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load home settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const updateForm = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const saveSettings = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key] ?? "");
      });

      const res = await axios.post(
        `${API}/home-settings/update.php`,
        formData
      );

      if (res.data?.success) {
        alert("Home page settings updated successfully");
        loadSettings();
      } else {
        alert(res.data?.message || "Failed to save home settings");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save home settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout
        title="Home Page Settings"
        subtitle="Manage public website home page content."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-[2rem] bg-slate-100 dark:bg-slate-800"
            />
          ))}
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Home Page Settings"
      subtitle="Control hero, counters, faculties and CTA content."
    >
      <form onSubmit={saveSettings} className="space-y-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-200/80 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/30">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-950 dark:to-cyan-950/30" />

          <div className="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46] dark:bg-cyan-400/10 dark:text-cyan-300">
                <Home size={18} />
                GIU Home Page CMS
              </div>

              <h1 className="max-w-4xl text-4xl font-black leading-tight text-slate-950 dark:text-white lg:text-6xl">
                Home Page{" "}
                <span className="bg-gradient-to-r from-[#065F46] to-[#0CACEF] bg-clip-text text-transparent">
                  Settings
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-500 dark:text-slate-300">
                Update public home page content without touching source code.
              </p>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-[#065F46] to-[#0CACEF] p-6 text-white shadow-2xl">
              <Sparkles size={34} />
              <h3 className="mt-5 text-2xl font-black">Live Content</h3>
              <p className="mt-2 font-bold text-white/80">
                Changes will power your public home page.
              </p>
            </div>
          </div>
        </div>

        <Panel
          title="Hero Section"
          subtitle="Main headline, text and call-to-action buttons."
          icon={Home}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Input
              label="Hero Badge"
              value={form.hero_badge}
              onChange={(v) => updateForm("hero_badge", v)}
            />

            <Input
              label="Primary Button Text"
              value={form.hero_primary_button}
              onChange={(v) => updateForm("hero_primary_button", v)}
            />

            <Input
              label="Primary Button Link"
              value={form.hero_primary_link}
              onChange={(v) => updateForm("hero_primary_link", v)}
            />

            <Input
              label="Secondary Button Text"
              value={form.hero_secondary_button}
              onChange={(v) => updateForm("hero_secondary_button", v)}
            />

            <Input
              label="Secondary Button Link"
              value={form.hero_secondary_link}
              onChange={(v) => updateForm("hero_secondary_link", v)}
            />

            <div className="md:col-span-2">
              <Textarea
                label="Hero Title"
                value={form.hero_title}
                onChange={(v) => updateForm("hero_title", v)}
              />
            </div>

            <div className="md:col-span-2">
              <Textarea
                label="Hero Text"
                value={form.hero_text}
                onChange={(v) => updateForm("hero_text", v)}
              />
            </div>
          </div>
        </Panel>

        <Panel
          title="Statistics Counters"
          subtitle="Numbers shown on home page hero card."
          icon={BarChart3}
        >
          <div className="grid gap-5 md:grid-cols-4">
            <Input
              type="number"
              label="Students"
              value={form.students_count}
              onChange={(v) => updateForm("students_count", v)}
            />

            <Input
              type="number"
              label="Programs"
              value={form.programs_count}
              onChange={(v) => updateForm("programs_count", v)}
            />

            <Input
              type="number"
              label="Lecturers"
              value={form.lecturers_count}
              onChange={(v) => updateForm("lecturers_count", v)}
            />

            <Input
              type="number"
              label="Faculties"
              value={form.faculties_count}
              onChange={(v) => updateForm("faculties_count", v)}
            />
          </div>
        </Panel>

        <Panel
          title="Faculties Section"
          subtitle="Manage featured faculties shown on home page."
          icon={GraduationCap}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Input
              label="Section Title"
              value={form.faculties_title}
              onChange={(v) => updateForm("faculties_title", v)}
            />

            <Input
              label="Section Subtitle"
              value={form.faculties_subtitle}
              onChange={(v) => updateForm("faculties_subtitle", v)}
            />

            <Input
              label="Faculty 1 Title"
              value={form.faculty_1_title}
              onChange={(v) => updateForm("faculty_1_title", v)}
            />

            <Input
              label="Faculty 2 Title"
              value={form.faculty_2_title}
              onChange={(v) => updateForm("faculty_2_title", v)}
            />

            <Textarea
              label="Faculty 1 Description"
              value={form.faculty_1_desc}
              onChange={(v) => updateForm("faculty_1_desc", v)}
            />

            <Textarea
              label="Faculty 2 Description"
              value={form.faculty_2_desc}
              onChange={(v) => updateForm("faculty_2_desc", v)}
            />

            <Input
              label="Faculty 3 Title"
              value={form.faculty_3_title}
              onChange={(v) => updateForm("faculty_3_title", v)}
            />

            <div />

            <Textarea
              label="Faculty 3 Description"
              value={form.faculty_3_desc}
              onChange={(v) => updateForm("faculty_3_desc", v)}
            />
          </div>
        </Panel>

        <Panel
          title="CTA Section"
          subtitle="Bottom call-to-action content."
          icon={Sparkles}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Input
              label="CTA Button Text"
              value={form.cta_button}
              onChange={(v) => updateForm("cta_button", v)}
            />

            <Input
              label="CTA Button Link"
              value={form.cta_link}
              onChange={(v) => updateForm("cta_link", v)}
            />

            <div className="md:col-span-2">
              <Textarea
                label="CTA Title"
                value={form.cta_title}
                onChange={(v) => updateForm("cta_title", v)}
              />
            </div>

            <div className="md:col-span-2">
              <Textarea
                label="CTA Text"
                value={form.cta_text}
                onChange={(v) => updateForm("cta_text", v)}
              />
            </div>
          </div>
        </Panel>

        <div className="sticky bottom-5 z-20 rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-slate-900/90">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-black text-slate-950 dark:text-white">
                Save home page settings
              </h3>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                These updates will appear on the public home page.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={loadSettings}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-5 py-4 font-black text-slate-700 dark:bg-slate-800 dark:text-slate-200"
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
                    <Save size={18} />
                    Save Home Settings
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}

function Panel({ title, subtitle, icon: Icon, children }) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-slate-900">
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white">
          <Icon size={23} />
        </div>

        <div>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">
            {title}
          </h2>
          <p className="mt-1 text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">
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
      <label className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">
        {label}
      </label>

      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? ""}
        required={required}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-cyan-500/20"
      />
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder }) {
  return (
    <div>
      {label && (
        <label className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">
          {label}
        </label>
      )}

      <textarea
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? ""}
        className="min-h-[130px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-cyan-500/20"
      />
    </div>
  );
}