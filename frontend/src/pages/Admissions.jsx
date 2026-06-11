import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  Search,
  Send,
  ShieldCheck,
  UploadCloud,
  User,
  UserPlus,
  X,
} from "lucide-react";
import api from "../services/api";
import heroBg from "../assets/giu1.png";

export default function Admissions() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
    message: "",
    document: null,
  });

  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [applicationId, setApplicationId] = useState("");
  const [error, setError] = useState("");

  const [trackId, setTrackId] = useState("");
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackingError, setTrackingError] = useState("");
  const [trackingResult, setTrackingResult] = useState(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "document") {
      const file = files[0];

      setForm({ ...form, document: file });

      if (previewUrl) URL.revokeObjectURL(previewUrl);

      if (file && file.type.startsWith("image/")) {
        setPreviewUrl(URL.createObjectURL(file));
      } else {
        setPreviewUrl("");
      }
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const removeDocument = () => {
    setForm({ ...form, document: null });
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setApplicationId("");

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("program", form.program);
      formData.append("message", form.message);

      if (form.document) {
        formData.append("document", form.document);
      }

      const res = await api.post("/applicants/create.php", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data.success) {
        setApplicationId(res.data.data.application_id);

        setForm({
          name: "",
          email: "",
          phone: "",
          program: "",
          message: "",
          document: null,
        });

        removeDocument();
      } else {
        setError(res.data.message || "Something went wrong");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to submit application. Check backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    setTrackingLoading(true);
    setTrackingError("");
    setTrackingResult(null);

    try {
      const res = await api.get("/applicants/track.php", {
        params: {
          application_id: trackId,
        },
      });

      if (res.data.success) {
        setTrackingResult(res.data.data);
      } else {
        setTrackingError(res.data.message || "Application not found");
      }
    } catch (err) {
      setTrackingError(
        err.response?.data?.message ||
          "Failed to track application. Check backend connection."
      );
    } finally {
      setTrackingLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 pb-24 pt-24 dark:bg-[#020617]">
      <div
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#0CACEF]/65" />
        <div className="absolute inset-0 bg-slate-950/40" />

        <div className="relative mx-auto max-w-7xl px-5 py-28 lg:px-8">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-cyan-100">
            Home / Admissions
          </p>

          <span className="inline-flex items-center gap-2 rounded-full bg-cyan-100 px-5 py-2 text-sm font-black text-[#075985] shadow-lg">
            <UserPlus size={16} />
            GIU Admissions
          </span>

          <h1 className="mt-6 max-w-4xl text-4xl font-black uppercase leading-tight text-white md:text-6xl">
            Apply & Track Admission
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/95">
            Submit your application online and use your Application ID to track
            your admission status.
          </p>

          <div className="mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
            <HeroStat icon={GraduationCap} value="20+" label="Programs" />
            <HeroStat icon={ShieldCheck} value="Secure" label="Online Apply" />
            <HeroStat icon={Clock} value="24/7" label="Track Status" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="-mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10">
            {applicationId && (
              <div className="mb-6 rounded-[2rem] border border-emerald-200 bg-emerald-50 p-6 text-center shadow-xl">
                <CheckCircle className="mx-auto text-emerald-600" size={38} />
                <h3 className="mt-3 text-xl font-black text-emerald-700">
                  Application Submitted Successfully
                </h3>
                <p className="mt-2 text-slate-700">Your Application ID is:</p>
                <p className="mt-2 text-2xl font-black text-[#065F46]">
                  {applicationId}
                </p>
              </div>
            )}

            {error && (
              <div className="mb-6 rounded-[2rem] border border-red-200 bg-red-50 p-5 text-center font-semibold text-red-700 shadow-xl">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="overflow-hidden rounded-[2.7rem] border border-cyan-100 bg-white shadow-2xl dark:border-white/10 dark:bg-white/10"
            >
              <div className="bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                    <FileText size={30} />
                  </div>

                  <div>
                    <h2 className="text-3xl font-black">
                      Online Application Form
                    </h2>
                    <p className="mt-1 text-white/85">
                      Complete your admission request carefully.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8 p-8">
                <FormSection
                  number="01"
                  title="Personal Information"
                  desc="Provide your correct contact information."
                >
                  <Field icon={User}>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      required
                      className="field-input"
                    />
                  </Field>

                  <Field icon={Mail}>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      required
                      className="field-input"
                    />
                  </Field>

                  <Field icon={Phone}>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      required
                      className="field-input"
                    />
                  </Field>
                </FormSection>

                <FormSection
                  number="02"
                  title="Program Selection"
                  desc="Choose the academic program you want to apply for."
                >
                  <select
                    name="program"
                    value={form.program}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-900 outline-none transition focus:border-[#0CACEF] dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
                  >
                    <option value="">Select Program</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Business Administration">
                      Business Administration
                    </option>
                    <option value="Public Health">Public Health</option>
                    <option value="Information Technology">
                      Information Technology
                    </option>
                  </select>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Message (Optional)"
                    className="h-32 w-full resize-none rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-[#0CACEF] dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
                  />
                </FormSection>

                <FormSection
                  number="03"
                  title="Upload Document"
                  desc="Upload certificate, ID, or supporting document."
                >
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-cyan-200 bg-cyan-50 p-8 text-center transition hover:border-[#0CACEF] hover:bg-cyan-100 dark:border-white/10 dark:bg-white/10">
                    <UploadCloud className="text-[#0CACEF]" size={42} />
                    <p className="mt-4 font-black text-[#075985] dark:text-cyan-300">
                      Click to upload document
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                      PDF, JPG, JPEG, PNG accepted
                    </p>

                    <input
                      type="file"
                      name="document"
                      onChange={handleChange}
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                    />
                  </label>

                  {form.document && (
                    <div className="rounded-[2rem] border border-cyan-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/10">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-black text-[#075985] dark:text-white">
                            {form.document.name}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                            {(form.document.size / 1024).toFixed(1)} KB
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={removeDocument}
                          className="rounded-full bg-red-50 p-3 text-red-600 transition hover:bg-red-100"
                        >
                          <X size={18} />
                        </button>
                      </div>

                      {previewUrl ? (
                        <img
                          src={previewUrl}
                          alt="Document preview"
                          className="mt-5 h-64 w-full rounded-2xl object-cover"
                        />
                      ) : (
                        <div className="mt-5 rounded-2xl bg-slate-50 p-5 text-center font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                          Preview available only for images.
                        </div>
                      )}
                    </div>
                  )}
                </FormSection>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] py-4 font-black text-white shadow-lg transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Application <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          <div className="relative z-10 space-y-8">
            <form
              onSubmit={handleTrack}
              className="rounded-[2.5rem] border border-cyan-100 bg-white p-8 shadow-2xl dark:border-white/10 dark:bg-white/10"
            >
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white shadow-lg">
                  <Search size={28} />
                </div>

                <div>
                  <h2 className="text-2xl font-black text-[#075985] dark:text-white">
                    Track Application
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                    Enter your Application ID to check your status.
                  </p>
                </div>
              </div>

              <input
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                placeholder="Example: GIU-2026-A1B2C3"
                required
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-[#0CACEF] dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
              />

              <button
                type="submit"
                disabled={trackingLoading}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#065F46] to-[#0CACEF] py-4 font-black text-white transition hover:scale-105 disabled:opacity-60"
              >
                {trackingLoading ? (
                  "Checking..."
                ) : (
                  <>
                    Check Status <Send size={18} />
                  </>
                )}
              </button>

              {trackingError && (
                <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 font-semibold text-red-700">
                  {trackingError}
                </div>
              )}

              {trackingResult && (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                  <h3 className="text-xl font-black text-[#065F46]">
                    Application Found
                  </h3>

                  <div className="mt-5 space-y-3 text-slate-700">
                    <p>
                      <strong>Application ID:</strong>{" "}
                      {trackingResult.application_id}
                    </p>
                    <p>
                      <strong>Name:</strong> {trackingResult.full_name}
                    </p>
                    <p>
                      <strong>Email:</strong> {trackingResult.email}
                    </p>
                    <p>
                      <strong>Phone:</strong> {trackingResult.phone}
                    </p>
                    <p>
                      <strong>Program:</strong> {trackingResult.program}
                    </p>
                    {(() => {
  const status = String(
    trackingResult.status || "pending"
  ).toLowerCase();

  return (
    <p>
      <strong>Status:</strong>{" "}
      <span
        className={`ml-2 inline-flex items-center rounded-full px-4 py-2 text-sm font-black shadow-sm ${
          status === "approved"
            ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
            : status === "rejected"
            ? "bg-red-100 text-red-700 border border-red-200"
            : "bg-amber-100 text-amber-700 border border-amber-200"
        }`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    </p>
  );
})()}
                  </div>
                </div>
              )}
            </form>

            <div className="rounded-[2.5rem] bg-gradient-to-br from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white shadow-2xl">
              <h3 className="text-2xl font-black">Admission Steps</h3>

              <div className="mt-6 space-y-4">
                <Step number="01" title="Complete Application" />
                <Step number="02" title="Upload Required Documents" />
                <Step number="03" title="Submit & Receive Application ID" />
                <Step number="04" title="Track Admission Status Online" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-[1.7rem] border border-white/20 bg-white/15 p-6 backdrop-blur-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-200 text-[#075985] shadow-lg">
        <Icon size={28} />
      </div>

      <h3 className="mt-5 text-3xl font-black text-white">{value}</h3>
      <p className="mt-2 font-semibold text-white/85">{label}</p>
    </div>
  );
}

function FormSection({ number, title, desc, children }) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
      <div className="mb-5 flex items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0CACEF] font-black text-white">
          {number}
        </div>

        <div>
          <h3 className="text-xl font-black text-[#075985] dark:text-white">
            {title}
          </h3>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-300">
            {desc}
          </p>
        </div>
      </div>

      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition focus-within:border-[#0CACEF] dark:border-white/10 dark:bg-slate-950/60">
      <Icon className="text-[#0CACEF]" size={20} />
      {children}
    </div>
  );
}

function Step({ number, title }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white font-black text-[#075985]">
        {number}
      </div>
      <p className="font-black">{title}</p>
    </div>
  );
}