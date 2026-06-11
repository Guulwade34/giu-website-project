import { useEffect, useState } from "react";
import {
  CheckCircle,
  Clock3,
  Eye,
  FileDown,
  Search,
  Trash2,
  UserCircle2,
  X,
  XCircle,
} from "lucide-react";
import api from "../../services/api";
import AdminLayout from "../layout/AdminLayout";

const API_URL = "https://giuwebsite.infinityfreeapp.com/giu-api";

const statusColors = {
  pending: "bg-amber-100 text-amber-700",
  reviewing: "bg-blue-100 text-blue-700",
  approved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-700",
  interview: "bg-purple-100 text-purple-700",
};

export default function Applicants() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const loadApplicants = async () => {
    try {
      setLoading(true);

      const res = await api.get("/applicants/list.php", {
        withCredentials: true,
      });

      if (res.data.success) {
        setApplicants(res.data.data || []);
      }
    } catch (err) {
      console.log("APPLICANTS ERROR:", err.response?.data || err);
      alert(err.response?.data?.message || "Failed to load applicants");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplicants();
  }, []);

  const approveApplicant = async (id) => {
    if (!window.confirm("Approve this applicant and convert to student?")) {
      return;
    }

    try {
      const res = await api.post(
        "/applicants/approve.php",
        { id },
        { withCredentials: true }
      );

      if (res.data.success) {
        alert(res.data.message || "Applicant approved and converted to student");
        loadApplicants();
      } else {
        alert(res.data.message || "Failed to approve applicant");
      }
    } catch (err) {
      console.log("APPROVE ERROR:", err.response?.data || err);
      alert(err.response?.data?.message || "Failed to approve applicant");
    }
  };

  const updateStatus = async (id, status) => {
    if (status === "approved") {
      approveApplicant(id);
      return;
    }

    try {
      const res = await api.post(
        "/applicants/update-status.php",
        { id, status },
        { withCredentials: true }
      );

      if (res.data.success) {
        loadApplicants();
      } else {
        alert(res.data.message || "Failed to update status");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

  const deleteApplicant = async (id) => {
    if (!window.confirm("Delete this applicant?")) return;

    try {
      const res = await api.post(
        "/applicants/delete.php",
        { id },
        { withCredentials: true }
      );

      if (res.data.success) {
        loadApplicants();
      } else {
        alert(res.data.message || "Failed to delete applicant");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete applicant");
    }
  };

  const filteredApplicants = applicants.filter((item) =>
    `${item.full_name || ""} ${item.email || ""} ${item.phone || ""} ${
      item.program || ""
    } ${item.application_id || ""} ${item.status || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AdminLayout
      title="Applicants Management"
      subtitle="Review, approve, reject, and manage student applications."
    >
      <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white shadow-2xl">
        <h2 className="text-4xl font-black">Admissions Control Center</h2>
        <p className="mt-3 max-w-2xl text-white/85">
          Manage all submitted applications, review documents, approve
          applicants, and update admission status.
        </p>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-[2rem] bg-white p-5 shadow-xl md:flex-row md:items-center">
        <div>
          <h3 className="text-2xl font-black text-[#065F46]">
            Applicants List
          </h3>
          <p className="font-semibold text-slate-500">
            Total applicants: {applicants.length}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full bg-slate-100 px-5 py-3">
          <Search size={18} className="text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search applicants..."
            className="bg-transparent outline-none"
          />
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-[2rem] bg-white shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px]">
            <thead className="bg-gradient-to-r from-[#065F46] to-[#0CACEF] text-white">
              <tr>
                <th className="px-6 py-5 text-left font-black">Applicant</th>
                <th className="px-6 py-5 text-left font-black">
                  Application ID
                </th>
                <th className="px-6 py-5 text-left font-black">Program</th>
                <th className="px-6 py-5 text-left font-black">Contact</th>
                <th className="px-6 py-5 text-left font-black">Status</th>
                <th className="px-6 py-5 text-left font-black">Date</th>
                <th className="px-6 py-5 text-center font-black">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-20 text-center font-bold text-slate-500"
                  >
                    Loading applicants...
                  </td>
                </tr>
              ) : filteredApplicants.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-20 text-center font-bold text-slate-500"
                  >
                    No applicants found.
                  </td>
                </tr>
              ) : (
                filteredApplicants.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white">
                          <UserCircle2 size={28} />
                        </div>
                        <div>
                          <h3 className="font-black text-slate-800">
                            {item.full_name}
                          </h3>
                          <p className="text-sm font-semibold text-slate-500">
                            Applicant
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700">
                        {item.application_id}
                      </span>
                    </td>

                    <td className="px-6 py-5 font-bold text-slate-700">
                      {item.program}
                    </td>

                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-700">{item.email}</p>
                      <p className="text-sm text-slate-500">{item.phone}</p>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full px-4 py-2 text-xs font-black capitalize ${
                          statusColors[item.status] || statusColors.pending
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 font-semibold text-slate-500">
                        <Clock3 size={16} />
                        {item.submitted_at
                          ? new Date(item.submitted_at).toLocaleDateString()
                          : "N/A"}
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          onClick={() => setSelected(item)}
                          title="View Details"
                          className="rounded-xl bg-slate-100 p-3 text-slate-700 hover:bg-slate-700 hover:text-white"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          onClick={() => updateStatus(item.id, "reviewing")}
                          title="Mark Reviewing"
                          className="rounded-xl bg-blue-100 p-3 text-blue-700 hover:scale-110"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          onClick={() => updateStatus(item.id, "approved")}
                          title="Approve and Convert to Student"
                          className="rounded-xl bg-emerald-100 p-3 text-emerald-700 hover:scale-110"
                        >
                          <CheckCircle size={18} />
                        </button>

                        <button
                          onClick={() => updateStatus(item.id, "rejected")}
                          title="Reject"
                          className="rounded-xl bg-red-100 p-3 text-red-700 hover:scale-110"
                        >
                          <XCircle size={18} />
                        </button>

                        {item.document && (
                          <a
                            href={`${API_URL}/uploads/applicants/${item.document}`}
                            target="_blank"
                            rel="noreferrer"
                            title="View Document"
                            className="rounded-xl bg-purple-100 p-3 text-purple-700 hover:scale-110"
                          >
                            <FileDown size={18} />
                          </a>
                        )}

                        <button
                          onClick={() => deleteApplicant(item.id)}
                          title="Delete"
                          className="rounded-xl bg-slate-200 p-3 text-slate-700 hover:scale-110"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl rounded-[2rem] bg-white p-8 shadow-2xl">
            <button
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 rounded-full bg-slate-100 p-3 text-slate-700"
            >
              <X size={20} />
            </button>

            <h2 className="text-3xl font-black text-[#065F46]">
              Applicant Details
            </h2>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Info label="Full Name" value={selected.full_name} />
              <Info label="Application ID" value={selected.application_id} />
              <Info label="Email" value={selected.email} />
              <Info label="Phone" value={selected.phone} />
              <Info label="Program" value={selected.program} />
             <div className="rounded-2xl bg-slate-50 p-5">
  <p className="text-sm font-black text-slate-400">Status</p>

  <div className="mt-3">
    <span
      className={`inline-flex rounded-full px-4 py-2 text-sm font-black capitalize ${
        statusColors[selected.status] || statusColors.pending
      }`}
    >
      {selected.status}
    </span>
  </div>
</div>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <p className="text-sm font-black text-slate-400">Message</p>
              <p className="mt-2 text-slate-700">
                {selected.message || "No message provided."}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => {
                  approveApplicant(selected.id);
                  setSelected(null);
                }}
                className="rounded-full bg-emerald-600 px-6 py-3 font-black text-white"
              >
                Approve & Convert
              </button>

              <button
                onClick={() => {
                  updateStatus(selected.id, "rejected");
                  setSelected(null);
                }}
                className="rounded-full bg-red-600 px-6 py-3 font-black text-white"
              >
                Reject
              </button>

              {selected.document && (
                <a
                  href={`${API_URL}/uploads/applicants/${selected.document}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#0CACEF] px-6 py-3 font-black text-white"
                >
                  View Document
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-5">
      <p className="text-sm font-black text-slate-400">{label}</p>
      <p className="mt-2 font-bold text-slate-800">{value || "N/A"}</p>
    </div>
  );
}