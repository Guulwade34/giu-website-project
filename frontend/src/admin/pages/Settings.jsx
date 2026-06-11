import { useEffect, useState } from "react";
import axios from "axios";
import {
  Building2,
  ExternalLink,
  Globe,
  Image,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Save,
  Settings as SettingsIcon,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  id: 1,
  site_name: "",
  tagline: "",
  logo: "",
  email: "",
  admissions_email: "",
  support_email: "",
  phone: "",
  whatsapp: "",
  address: "",
  office_hours: "",
  map_url: "",
  facebook: "",
  twitter: "",
  linkedin: "",
  instagram: "",
  youtube: "",
  seo_title: "",
  seo_description: "",
  footer_text: "",
  apply_link: "/admissions",
  maintenance_mode: 0,
  maintenance_title: "",
  maintenance_message: "",
  maintenance_countdown: "",
  admissions_open: 1,
  application_fee: "",
  intake_year: "",
  admission_deadline: "",
  auto_student_id: 1,
  student_id_prefix: "GIU",
  theme_mode: "light",
  primary_color: "#065F46",
  secondary_color: "#0CACEF",
  announcement_enabled: 0,
  announcement_text: "",
  smtp_host: "",
  smtp_port: "",
  smtp_username: "",
  smtp_password: "",
  analytics_enabled: 1,
  backup_frequency: "daily",
};

export default function Settings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [logoFile, setLogoFile] = useState(null);
  const [previewLogo, setPreviewLogo] = useState("");

  const applyThemeMode = (mode) => {
    let finalTheme = mode;

    if (mode === "system") {
      finalTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    if (finalTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    window.dispatchEvent(
      new CustomEvent("giu-theme-change", {
        detail: { theme: finalTheme },
      })
    );
  };

  const updateForm = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

    if (key === "theme_mode") {
      applyThemeMode(value);
    }

    if (key === "primary_color") {
      document.documentElement.style.setProperty("--primary-color", value);
    }

    if (key === "secondary_color") {
      document.documentElement.style.setProperty("--secondary-color", value);
    }
  };

  const loadSettings = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/settings/get.php`);

      if (res.data?.success && res.data.data) {
        const data = res.data.data;

        const loadedForm = {
          ...emptyForm,
          ...data,
          id: data.id || 1,
          site_name: data.site_name || data.website_name || "",
          tagline: data.tagline || data.hero_description || "",
          footer_text: data.footer_text || data.hero_description || "",
          apply_link: data.apply_link || "/admissions",
          maintenance_mode: Number(data.maintenance_mode || 0),
          admissions_open: Number(data.admissions_open ?? 1),
          auto_student_id: Number(data.auto_student_id ?? 1),
          announcement_enabled: Number(data.announcement_enabled || 0),
          analytics_enabled: Number(data.analytics_enabled ?? 1),
          student_id_prefix: data.student_id_prefix || "GIU",
          theme_mode: data.theme_mode || localStorage.getItem("theme") || "light",
          primary_color: data.primary_color || "#065F46",
          secondary_color: data.secondary_color || "#0CACEF",
          backup_frequency: data.backup_frequency || "daily",
        };

        setForm(loadedForm);

        document.documentElement.style.setProperty(
          "--primary-color",
          loadedForm.primary_color
        );

        document.documentElement.style.setProperty(
          "--secondary-color",
          loadedForm.secondary_color
        );

        applyThemeMode(loadedForm.theme_mode);

        setPreviewLogo(data.logo ? `${API}/uploads/settings/${data.logo}` : "");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  useEffect(() => {
    if (form.theme_mode !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemChange = () => {
      applyThemeMode("system");
    };

    media.addEventListener("change", handleSystemChange);

    return () => {
      media.removeEventListener("change", handleSystemChange);
    };
  }, [form.theme_mode]);

  const saveSettings = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      applyThemeMode(form.theme_mode);

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key] ?? "");
      });
      formData.append("old_logo", form.logo || "");

      if (logoFile) {
        formData.append("logo", logoFile);
      }

      const res = await axios.post(`${API}/settings/update.php`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data?.success) {
        alert("Website settings updated successfully");
        setLogoFile(null);
        loadSettings();
      } else {
        alert(res.data?.message || "Failed to save settings");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const handleLogoChange = (file) => {
    if (!file) return;
    setLogoFile(file);
    setPreviewLogo(URL.createObjectURL(file));
  };

  const removeLogoPreview = () => {
    setLogoFile(null);
    setPreviewLogo(form.logo ? `${API}/uploads/settings/${form.logo}` : "");
  };

  if (loading) {
    return (
      <AdminLayout
        title="Website Settings"
        subtitle="Manage GIU public website identity and contact information."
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
      title="Website Settings"
      subtitle="Manage GIU public website identity and contact information."
    >
      <form onSubmit={saveSettings} className="space-y-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-200/80 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/30">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-950 dark:to-cyan-950/30" />

          <div className="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46] dark:bg-cyan-400/10 dark:text-cyan-300">
                <SettingsIcon size={18} />
                GIU Website CMS Settings
              </div>

              <h1 className="max-w-4xl text-4xl font-black leading-tight text-slate-950 dark:text-white lg:text-6xl">
                Website Settings{" "}
                <span className="bg-gradient-to-r from-[#065F46] to-[#0CACEF] bg-clip-text text-transparent">
                  Center
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-500 dark:text-slate-300">
                Control branding, admissions, maintenance, SEO, SMTP, analytics,
                backups and public website behavior.
              </p>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-[#065F46] to-[#0CACEF] p-6 text-white shadow-2xl">
              <Globe size={34} />
              <h3 className="mt-5 text-2xl font-black">Live Website</h3>
              <p className="mt-2 font-bold text-white/80">
                Settings here power your public GIU website.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Building2} title="Site Name" value={form.site_name} />
          <StatCard icon={Mail} title="Main Email" value={form.email} />
          <StatCard icon={Phone} title="Phone" value={form.phone} />
          <StatCard icon={MapPin} title="Address" value={form.address} />
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-8">
            <Panel
              title="Brand Identity"
              subtitle="Upload logo and manage university name."
              icon={Image}
            >
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 text-center dark:border-white/10 dark:bg-slate-950">
                <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-[2rem] border bg-white shadow-xl dark:border-white/10 dark:bg-slate-900">
                  {previewLogo ? (
                    <img
                      src={previewLogo}
                      alt="GIU Logo"
                      className="h-full w-full object-contain p-3"
                    />
                  ) : (
                    <Image size={42} className="text-slate-400" />
                  )}
                </div>

                <h3 className="mt-5 text-xl font-black text-slate-950 dark:text-white">
                  {form.site_name || "Gedo International University"}
                </h3>

                <p className="mt-1 text-sm font-bold text-slate-500 dark:text-slate-400">
                  {form.tagline || "Excellence Through Knowledge"}
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-3 font-black text-white shadow-lg">
                    <Upload size={17} />
                    Upload Logo
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => handleLogoChange(e.target.files[0])}
                    />
                  </label>

                  {logoFile && (
                    <button
                      type="button"
                      onClick={removeLogoPreview}
                      className="inline-flex items-center gap-2 rounded-2xl bg-red-50 px-5 py-3 font-black text-red-600 dark:bg-red-500/10"
                    >
                      <X size={17} />
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </Panel>

            <Panel
              title="Theme & Branding"
              subtitle="Manage website appearance and colors."
              icon={Sparkles}
            >
              <div className="grid gap-5">
                <Select
                  label="Theme Mode"
                  value={form.theme_mode}
                  onChange={(v) => updateForm("theme_mode", v)}
                  options={[
                    ["light", "Light"],
                    ["dark", "Dark"],
                    ["system", "System"],
                  ]}
                />

                <ColorInput
                  label="Primary Color"
                  value={form.primary_color}
                  onChange={(v) => updateForm("primary_color", v)}
                />

                <ColorInput
                  label="Secondary Color"
                  value={form.secondary_color}
                  onChange={(v) => updateForm("secondary_color", v)}
                />
              </div>
            </Panel>
          </div>

          <div className="space-y-8">
            <Panel
              title="Basic Website Information"
              subtitle="Main university identity and CTA link."
              icon={Building2}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="University Name" value={form.site_name} onChange={(v) => updateForm("site_name", v)} required />
                <Input label="Tagline" value={form.tagline} onChange={(v) => updateForm("tagline", v)} />
                <Input label="Apply Button Link" value={form.apply_link} onChange={(v) => updateForm("apply_link", v)} placeholder="/admissions" />
                <Input label="Address" value={form.address} onChange={(v) => updateForm("address", v)} />
              </div>
            </Panel>

            <Panel title="Maintenance Mode" subtitle="Enable maintenance page and countdown timer." icon={SettingsIcon}>
              <div className="grid gap-5 md:grid-cols-2">
                <Select label="Maintenance Mode" value={String(form.maintenance_mode)} onChange={(v) => updateForm("maintenance_mode", Number(v))} options={[["0", "OFF"], ["1", "ON"]]} />
                <Input label="Countdown Date & Time" type="datetime-local" value={form.maintenance_countdown} onChange={(v) => updateForm("maintenance_countdown", v)} />
                <Input label="Maintenance Title" value={form.maintenance_title} onChange={(v) => updateForm("maintenance_title", v)} placeholder="Website Under Maintenance" />

                <div className="md:col-span-2">
                  <Textarea label="Maintenance Message" value={form.maintenance_message} onChange={(v) => updateForm("maintenance_message", v)} placeholder="Our website is currently under maintenance. Please check back soon." />
                </div>
              </div>
            </Panel>

            <Panel title="Admissions Settings" subtitle="Application fee, intake, deadline and student ID generation." icon={Building2}>
              <div className="grid gap-5 md:grid-cols-2">
                <Select label="Admissions Status" value={String(form.admissions_open)} onChange={(v) => updateForm("admissions_open", Number(v))} options={[["1", "Open"], ["0", "Closed"]]} />
                <Input label="Application Fee" type="number" value={form.application_fee} onChange={(v) => updateForm("application_fee", v)} placeholder="25.00" />
                <Input label="Intake Year" value={form.intake_year} onChange={(v) => updateForm("intake_year", v)} placeholder="2026" />
                <Input label="Admission Deadline" type="date" value={form.admission_deadline} onChange={(v) => updateForm("admission_deadline", v)} />
                <Select label="Auto Student ID Generation" value={String(form.auto_student_id)} onChange={(v) => updateForm("auto_student_id", Number(v))} options={[["1", "Enabled"], ["0", "Disabled"]]} />
                <Input label="Student ID Prefix" value={form.student_id_prefix} onChange={(v) => updateForm("student_id_prefix", v)} placeholder="GIU" />
              </div>
            </Panel>

            <Panel title="Contact Information" subtitle="Email, phone, admissions and support contact details." icon={Phone}>
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="Main Email Address" value={form.email} onChange={(v) => updateForm("email", v)} type="email" icon={Mail} />
                <Input label="Admissions Email" value={form.admissions_email} onChange={(v) => updateForm("admissions_email", v)} type="email" icon={Mail} />
                <Input label="Support Email" value={form.support_email} onChange={(v) => updateForm("support_email", v)} type="email" icon={Mail} />
                <Input label="Phone Number" value={form.phone} onChange={(v) => updateForm("phone", v)} icon={Phone} />
                <Input label="WhatsApp Number" value={form.whatsapp} onChange={(v) => updateForm("whatsapp", v)} icon={Phone} />
              </div>
            </Panel>

            <Panel title="Location & Office Hours" subtitle="Campus map link and working hours." icon={MapPin}>
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="Office Hours" value={form.office_hours} onChange={(v) => updateForm("office_hours", v)} />
                <Input label="Google Map URL" value={form.map_url} onChange={(v) => updateForm("map_url", v)} icon={MapPin} />
              </div>
            </Panel>

            <Panel title="Announcement Bar" subtitle="Display announcement globally on the public website." icon={Mail}>
              <div className="grid gap-5">
                <Select label="Announcement Status" value={String(form.announcement_enabled)} onChange={(v) => updateForm("announcement_enabled", Number(v))} options={[["0", "Disabled"], ["1", "Enabled"]]} />
                <Textarea label="Announcement Text" value={form.announcement_text} onChange={(v) => updateForm("announcement_text", v)} placeholder="Admissions are now open for 2026 intake." />
              </div>
            </Panel>

            <Panel title="Social Media Links" subtitle="Public social links shown in footer and contact areas." icon={Globe}>
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="Facebook" value={form.facebook} onChange={(v) => updateForm("facebook", v)} icon={ExternalLink} />
                <Input label="Twitter / X" value={form.twitter} onChange={(v) => updateForm("twitter", v)} icon={ExternalLink} />
                <Input label="LinkedIn" value={form.linkedin} onChange={(v) => updateForm("linkedin", v)} icon={ExternalLink} />
                <Input label="Instagram" value={form.instagram} onChange={(v) => updateForm("instagram", v)} icon={Globe} />
                <Input label="YouTube" value={form.youtube} onChange={(v) => updateForm("youtube", v)} icon={ExternalLink} />
              </div>
            </Panel>

            <Panel title="SEO Settings" subtitle="Improve how your website appears on Google." icon={Globe}>
              <div className="grid gap-5">
                <Input label="SEO Title" value={form.seo_title} onChange={(v) => updateForm("seo_title", v)} />
                <Textarea label="SEO Description" value={form.seo_description} onChange={(v) => updateForm("seo_description", v)} />
              </div>
            </Panel>

            <Panel title="SMTP Email Settings" subtitle="Configure outgoing email server." icon={Mail}>
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="SMTP Host" value={form.smtp_host} onChange={(v) => updateForm("smtp_host", v)} />
                <Input label="SMTP Port" value={form.smtp_port} onChange={(v) => updateForm("smtp_port", v)} />
                <Input label="SMTP Username" value={form.smtp_username} onChange={(v) => updateForm("smtp_username", v)} />
                <Input label="SMTP Password" type="password" value={form.smtp_password} onChange={(v) => updateForm("smtp_password", v)} />
              </div>
            </Panel>

            <Panel title="Analytics & Tracking" subtitle="Enable analytics and visitor monitoring." icon={Globe}>
              <Select label="Analytics Status" value={String(form.analytics_enabled)} onChange={(v) => updateForm("analytics_enabled", Number(v))} options={[["1", "Enabled"], ["0", "Disabled"]]} />
            </Panel>

            <Panel title="Backup Settings" subtitle="Configure database backup frequency." icon={RefreshCw}>
              <Select label="Backup Frequency" value={form.backup_frequency} onChange={(v) => updateForm("backup_frequency", v)} options={[["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"]]} />
            </Panel>

            <Panel title="Footer Text" subtitle="Copyright or footer note shown across the website." icon={Mail}>
              <Textarea label="Footer Text" value={form.footer_text} onChange={(v) => updateForm("footer_text", v)} placeholder="© 2026 Gedo International University. All rights reserved." />
            </Panel>

            <div className="sticky bottom-5 z-20 rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-slate-900/90">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-black text-slate-950 dark:text-white">Save website settings</h3>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    Updates will be saved to your GIU website database.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={loadSettings} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-5 py-4 font-black text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <RefreshCw size={18} />
                    Reset
                  </button>

                  <button type="submit" disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-7 py-4 font-black text-white shadow-xl disabled:opacity-60">
                    {saving ? "Saving..." : <><Save size={18} /> Save Settings</>}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}

function StatCard({ icon: Icon, title, value }) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl transition hover:-translate-y-2 hover:scale-[1.02] dark:border-white/10 dark:bg-slate-900">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white">
        <Icon size={26} />
      </div>
      <p className="mt-5 text-sm font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</p>
      <h3 className="mt-2 truncate text-lg font-black text-slate-950 dark:text-white">{value ?? "Not set"}</h3>
    </div>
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
          <h2 className="text-xl font-black text-slate-950 dark:text-white">{title}</h2>
          <p className="mt-1 text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function Input({ label, value, onChange, placeholder, required, type = "text", icon: Icon }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">{label}</label>
      <div className="relative">
        {Icon && <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />}
        <input
          type={type}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? ""}
          required={required}
          className={`w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-cyan-500/20 ${Icon ? "pl-11" : ""}`}
        />
      </div>
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder }) {
  return (
    <div>
      {label && <label className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">{label}</label>}
      <textarea
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? ""}
        className="min-h-[130px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-cyan-500/20"
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">{label}</label>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none focus:ring-4 focus:ring-cyan-100 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:focus:ring-cyan-500/20"
      >
        {options.map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
    </div>
  );
}

function ColorInput({ label, value, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700 dark:text-slate-200">{label}</label>
      <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 dark:border-white/10 dark:bg-slate-950">
        <input
          type="color"
          value={value ?? "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 w-16 cursor-pointer rounded-xl"
        />
        <span className="font-black text-slate-800 dark:text-white">{value ?? "#000000"}</span>
      </div>
    </div>
  );
}