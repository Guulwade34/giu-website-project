import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  Mail,
  Phone,
  Search,
  Trash2,
  User,
  XCircle,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function CareerApplications() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");

  const loadApplications = async () => {
    try {
      const res = await fetch(`${API_URL}/careers/applications-list.php`);
      const data = await res.json();

      if (data.success) {
        setApplications(data.data || []);
      }
    } catch (err) {
      console.log("CAREER APPLICATIONS ERROR:", err);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/careers/application-status.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status }),
      });

      const data = await res.json();

      if (data.success) {
        loadApplications();
      } else {
        alert(data.message || "Failed to update status");
      }
    } catch (err) {
      alert(err.message || "Failed to update status");
    }
  };

  const deleteApplication = async (id) => {
    if (!window.confirm("Delete this application?")) return;

    try {
      const res = await fetch(`${API_URL}/careers/application-delete.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (data.success) {
        loadApplications();
      } else {
        alert(data.message || "Failed to delete application");
      }
    } catch (err) {
      alert(err.message || "Failed to delete application");
    }
  };

  const filteredApplications = applications.filter((app) => {
    const text = `${app.full_name || ""} ${app.email || ""} ${
      app.phone || ""
    } ${app.service_title || ""} ${app.status || ""}`;

    return text.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <AdminLayout
      title="Career Applications"
      subtitle="Review student career service applications and CV submissions."
    >
      <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white shadow-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
          <BriefcaseBusiness size={16} />
          Career Applications
        </span>

        <h2 className="mt-5 text-4xl font-black">
          Manage Career Applications
        </h2>

        <p className="mt-3 max-w-2xl text-white/85">
          View submitted applications, download CVs, update application status,
          and remove invalid submissions.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-4">
        <Stat label="Total" value={applications.length} />
        <Stat
          label="Pending"
          value={applications.filter((a) => a.status === "pending").length}
        />
        <Stat
          label="Accepted"
          value={applications.filter((a) => a.status === "accepted").length}
        />
        <Stat
          label="Rejected"
          value={applications.filter((a) => a.status === "rejected").length}
        />
      </div>

      <div className="mt-8 rounded-[2rem] bg-white p-5 shadow-xl">
        <div className="flex items-center gap-3 rounded-full bg-slate-100 px-5 py-3">
          <Search size={18} className="text-slate-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search applications..."
            className="w-full bg-transparent outline-none"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-6">
        {filteredApplications.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-10 text-center shadow-xl">
            <h3 className="text-2xl font-black text-[#065F46]">
              No Applications Found
            </h3>

            <p className="mt-2 text-slate-500">
              Career applications will appear here after students submit forms.
            </p>
          </div>
        ) : (
          filteredApplications.map((app) => (
            <div
              key={app.id}
              className="rounded-[2rem] bg-white p-6 shadow-xl"
            >
              <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <Badge>{app.status}</Badge>
                    <Badge type="category">
                      {app.service_category || "Career Service"}
                    </Badge>
                  </div>

                  <h3 className="mt-4 text-2xl font-black text-slate-900">
                    {app.full_name}
                  </h3>

                  <p className="mt-2 font-bold text-[#0CACEF]">
                    {app.service_title || "No service selected"}
                  </p>

                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    <Info icon={<Mail />} label="Email" value={app.email} />
                    <Info icon={<Phone />} label="Phone" value={app.phone} />
                    <Info icon={<User />} label="Faculty" value={app.faculty} />
                    <Info
                      icon={<BriefcaseBusiness />}
                      label="Program"
                      value={app.program}
                    />
                  </div>

                  {app.cover_letter && (
                    <div className="mt-5 rounded-2xl bg-slate-50 p-5">
                      <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                        Cover Letter
                      </p>

                      <p className="mt-2 whitespace-pre-line leading-7 text-slate-600">
                        {app.cover_letter}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {app.cv_file && (
                    <a
                      href={`${API_URL}/uploads/career-cvs/${app.cv_file}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 font-black text-white"
                    >
                      <Download size={18} />
                      Download CV
                    </a>
                  )}

                  <button
                    onClick={() => updateStatus(app.id, "reviewed")}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-cyan-50 px-5 py-3 font-black text-[#0CACEF]"
                  >
                    Reviewed
                  </button>

                  <button
                    onClick={() => updateStatus(app.id, "accepted")}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-50 px-5 py-3 font-black text-emerald-600"
                  >
                    <CheckCircle2 size={18} />
                    Accept
                  </button>

                  <button
                    onClick={() => updateStatus(app.id, "rejected")}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-red-50 px-5 py-3 font-black text-red-600"
                  >
                    <XCircle size={18} />
                    Reject
                  </button>

                  <button
                    onClick={() => deleteApplication(app.id)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-100 px-5 py-3 font-black text-slate-700 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl">
      <h3 className="text-3xl font-black text-[#065F46]">{value}</h3>
      <p className="font-bold text-slate-500">{label}</p>
    </div>
  );
}

function Badge({ children, type }) {
  const value = String(children || "pending").toLowerCase();

  const styles = {
    pending: "bg-amber-50 text-amber-700",
    reviewed: "bg-cyan-50 text-cyan-700",
    accepted: "bg-emerald-50 text-emerald-700",
    rejected: "bg-red-50 text-red-700",
  };

  const categoryStyle = "bg-slate-100 text-slate-700";

  return (
    <span
      className={`rounded-full px-4 py-2 text-xs font-black uppercase ${
        type === "category"
          ? categoryStyle
          : styles[value] || "bg-slate-100 text-slate-600"
      }`}
    >
      {children || "pending"}
    </span>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
      <div className="text-[#0CACEF]">{icon}</div>

      <div>
        <p className="text-xs font-black uppercase tracking-wider text-slate-400">
          {label}
        </p>

        <p className="mt-1 font-black text-slate-800">
          {value || "Not specified"}
        </p>
      </div>
    </div>
  );
}