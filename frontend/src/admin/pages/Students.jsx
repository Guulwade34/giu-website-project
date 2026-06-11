import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  BadgeCheck,
  CalendarDays,
  Download,
  Edit,
  Eye,
  Filter,
  GraduationCap,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const emptyForm = {
    student_id: "",
    full_name: "",
    email: "",
    phone: "",
    program: "",
    status: "active",
  };

  const [form, setForm] = useState(emptyForm);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/students/list.php`, {
        withCredentials: true,
      });

      if (res.data?.success) {
        setStudents(Array.isArray(res.data.data) ? res.data.data : []);
      } else {
        setStudents([]);
        alert(res.data?.message || "Failed to load students");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const openCreate = () => {
    setEditingStudent(null);
    setForm(emptyForm);
    setShowAddModal(true);
  };

  const openEdit = (student) => {
    setEditingStudent(student);
    setForm({
      student_id: student.student_id || "",
      full_name: student.full_name || "",
      email: student.email || "",
      phone: student.phone || "",
      program: student.program || "",
      status: student.status || "active",
    });
    setShowAddModal(true);
  };

  const saveStudent = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        editingStudent
          ? `${API}/students/update.php`
          : `${API}/students/create.php`,
        editingStudent ? { ...form, id: editingStudent.id } : form,
        { withCredentials: true }
      );

      setShowAddModal(false);
      setEditingStudent(null);
      setForm(emptyForm);
      fetchStudents();

      alert(
        editingStudent
          ? "Student updated successfully"
          : "Student added successfully"
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save student");
    }
  };

  const deleteStudent = async (id) => {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
      await axios.post(
        `${API}/students/delete.php`,
        { id },
        { withCredentials: true }
      );
      fetchStudents();
      alert("Student deleted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete student");
    }
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchText = `${student.full_name || ""} ${
        student.student_id || ""
      } ${student.email || ""} ${student.phone || ""} ${student.program || ""} ${
        student.status || ""
      }`;

      const matchesSearch = searchText
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const currentStatus = (student.status || "").toLowerCase().trim();
      const selectedStatus = (statusFilter || "All").toLowerCase().trim();

      return selectedStatus === "all"
        ? matchesSearch
        : matchesSearch && currentStatus === selectedStatus;
    });
  }, [students, search, statusFilter]);

  const downloadCSV = (data = filteredStudents) => {
    const headers = [
      "ID",
      "Student ID",
      "Applicant ID",
      "Full Name",
      "Email",
      "Phone",
      "Program",
      "Status",
      "Created At",
    ];

    const rows = data.map((s) => [
      s.id || "",
      s.student_id || "",
      s.applicant_id || "",
      s.full_name || "",
      s.email || "",
      s.phone || "",
      s.program || "",
      s.status || "",
      s.created_at || "",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows]
        .map((row) =>
          row
            .map((value) => `"${String(value).replaceAll('"', '""')}"`)
            .join(",")
        )
        .join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download =
      data.length === 1
        ? `${data[0].student_id || "student"}_profile.csv`
        : "giu_students.csv";
    link.click();
  };

  const activeStudents = students.filter(
    (s) => (s.status || "").toLowerCase().trim() === "active"
  ).length;

  const programsCount = new Set(students.map((s) => s.program).filter(Boolean))
    .size;

  return (
    <AdminLayout
      title="Students Management"
      subtitle="Manage university students, programs and registrations."
    >
      <div className="space-y-8">
        {/* PREMIUM TOP AREA */}
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-4xl font-black text-slate-950">
              Students{" "}
              <span className="bg-gradient-to-r from-[#065F46] to-[#0CACEF] bg-clip-text text-transparent">
                Management
              </span>
            </h1>

            <p className="mt-2 font-semibold text-slate-500">
              Manage university students, programs and registrations.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative w-full sm:w-[390px]">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students, ID, email, program..."
                className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 font-semibold outline-none shadow-sm transition focus:border-cyan-300 focus:ring-4 focus:ring-cyan-100"
              />
            </div>

            <button
              onClick={openCreate}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-6 py-4 font-black text-white shadow-xl shadow-cyan-500/20 transition hover:-translate-y-0.5"
            >
              <Plus size={18} />
              Add Student
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Students"
            value={students.length}
            icon={Users}
            badge="All Records"
            tone="emerald"
            footer="All registered students"
          />
          <StatCard
            title="Active Students"
            value={activeStudents}
            icon={UserCheck}
            badge="Active"
            tone="blue"
            footer="Currently active students"
          />
          <StatCard
            title="Programs"
            value={programsCount}
            icon={GraduationCap}
            badge="Academic"
            tone="purple"
            footer="Academic programs"
          />
          <StatCard
            title="Filtered Result"
            value={filteredStudents.length}
            icon={Sparkles}
            badge="Current View"
            tone="orange"
            footer="Current search result"
          />
        </div>

        {/* DIRECTORY FILTER */}
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-950">
                Students Directory
              </h2>

              <p className="mt-1 max-w-xl text-sm font-semibold leading-6 text-slate-500">
                Search, filter, view, export, edit, add and manage all
                registered students.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative w-full sm:w-[390px]">
                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search name, ID, email, program..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 font-semibold outline-none transition focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="relative">
                <Filter
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-full min-w-[190px] rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-11 pr-4 font-black outline-none transition focus:bg-white focus:ring-4 focus:ring-cyan-100"
                >
                  <option value="All">All Status</option>
                  <option value="active">active</option>
                  <option value="inactive">inactive</option>
                  <option value="suspended">suspended</option>
                  <option value="graduated">graduated</option>
                </select>
              </div>

              <button
                onClick={fetchStudents}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#065F46]"
              >
                <RefreshCw size={18} />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-200/80">
          <div className="hidden grid-cols-12 rounded-2xl bg-gradient-to-r from-emerald-50 to-cyan-50 px-6 py-5 text-sm font-black uppercase tracking-wide text-slate-950 lg:grid">
            <div className="col-span-3">Student</div>
            <div className="col-span-2">Student ID</div>
            <div className="col-span-2">Program</div>
            <div className="col-span-2">Contact</div>
            <div>Status</div>
            <div>Date</div>
            <div className="text-center">Actions</div>
          </div>

          {loading ? (
            <div className="space-y-4 p-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-3xl bg-slate-100"
                />
              ))}
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="p-16 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-50 text-cyan-600">
                <GraduationCap size={38} />
              </div>

              <h3 className="mt-5 text-2xl font-black text-slate-800">
                No students found
              </h3>
            </div>
          ) : (
            filteredStudents.map((student) => (
              <div
                key={student.id}
                className="grid gap-5 border-b border-slate-100 p-6 transition hover:bg-cyan-50/40 lg:grid-cols-12 lg:items-center"
              >
                <div className="col-span-3 flex items-center gap-4">
                  <Avatar name={student.full_name} />

                  <div>
                    <h3 className="text-lg font-black capitalize text-slate-950">
                      {student.full_name}
                    </h3>
                    <p className="text-sm font-bold text-slate-500">
                      Official GIU Student
                    </p>
                  </div>
                </div>

                <div className="col-span-2">
                  <span className="inline-flex rounded-2xl bg-slate-100 px-4 py-3 text-sm font-black text-slate-900">
                    {student.student_id}
                  </span>
                </div>

                <div className="col-span-2">
                  <p className="font-black text-slate-900">{student.program}</p>
                  <p className="text-sm font-semibold text-slate-500">
                    Academic Program
                  </p>
                </div>

                <div className="col-span-2 space-y-1">
                  <p className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Mail size={15} /> {student.email}
                  </p>
                  <p className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <Phone size={15} /> {student.phone}
                  </p>
                </div>

                <div>
                  <StatusBadge status={student.status} />
                  <p className="mt-2 flex items-center gap-2 text-xs font-bold text-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Active
                  </p>
                </div>

                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <CalendarDays size={16} />
                  {student.created_at?.slice(0, 10)}
                </div>

                <div className="flex items-center justify-center gap-2">
                  <ActionButton
                    icon={Eye}
                    color="blue"
                    onClick={() => setSelectedStudent(student)}
                  />
                  <ActionButton
                    icon={Edit}
                    color="emerald"
                    onClick={() => openEdit(student)}
                  />
                  <ActionButton
                    icon={Download}
                    color="green"
                    onClick={() => downloadCSV([student])}
                  />
                  <ActionButton
                    icon={Trash2}
                    color="red"
                    onClick={() => deleteStudent(student.id)}
                  />
                </div>
              </div>
            ))
          )}

          <div className="flex flex-col gap-4 px-6 py-5 text-sm font-semibold text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {filteredStudents.length} of {students.length} students
            </span>

            <button
              onClick={() => downloadCSV()}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-5 py-3 font-black text-slate-700 transition hover:bg-slate-200"
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>
        </div>

        {selectedStudent && (
          <Modal title="Student Profile" onClose={() => setSelectedStudent(null)}>
            <div className="mb-6 rounded-3xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] p-5 text-white">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-2xl font-black">
                  {getInitials(selectedStudent.full_name)}
                </div>
                <div>
                  <h3 className="text-2xl font-black">
                    {selectedStudent.full_name}
                  </h3>
                  <p className="font-semibold text-white/80">
                    {selectedStudent.student_id}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Info label="Student ID" value={selectedStudent.student_id} />
              <Info label="Applicant ID" value={selectedStudent.applicant_id} />
              <Info label="Full Name" value={selectedStudent.full_name} />
              <Info label="Email" value={selectedStudent.email} />
              <Info label="Phone" value={selectedStudent.phone} />
              <Info label="Program" value={selectedStudent.program} />
              <Info label="Status" value={selectedStudent.status} />
              <Info label="Registered Date" value={selectedStudent.created_at} />
            </div>
          </Modal>
        )}

        {showAddModal && (
          <Modal
            title={editingStudent ? "Edit Student" : "Add New Student"}
            onClose={() => {
              setShowAddModal(false);
              setEditingStudent(null);
              setForm(emptyForm);
            }}
          >
            <form onSubmit={saveStudent} className="grid gap-6">
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Student ID"
                  value={form.student_id}
                  onChange={(v) => setForm({ ...form, student_id: v })}
                  placeholder="Leave empty to auto-generate"
                />
                <Input
                  label="Full Name"
                  value={form.full_name}
                  onChange={(v) => setForm({ ...form, full_name: v })}
                  required
                />
                <Input
                  label="Email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  required
                />
                <Input
                  label="Phone"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                />
                <Input
                  label="Program"
                  value={form.program}
                  onChange={(v) => setForm({ ...form, program: v })}
                  required
                />
              </div>

              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100"
              >
                <option value="active">active</option>
                <option value="inactive">inactive</option>
                <option value="suspended">suspended</option>
                <option value="graduated">graduated</option>
              </select>

              <button className="rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-4 font-black text-white">
                {editingStudent ? "Update Student" : "Save Student"}
              </button>
            </form>
          </Modal>
        )}
      </div>
    </AdminLayout>
  );
}

function getInitials(name) {
  return (name || "GIU")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Avatar({ name }) {
  return (
    <div className="relative">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-xl font-black text-white shadow-xl shadow-cyan-500/20">
        {getInitials(name)}
      </div>
      <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-emerald-500" />
    </div>
  );
}

function StatCard({ title, value, icon: Icon, badge, tone, footer }) {
  const tones = {
    emerald: "from-emerald-500 to-green-600 text-emerald-700 bg-emerald-50",
    blue: "from-blue-500 to-cyan-500 text-blue-700 bg-blue-50",
    purple: "from-purple-500 to-violet-600 text-purple-700 bg-purple-50",
    orange: "from-orange-400 to-amber-500 text-orange-700 bg-orange-50",
  };

  const activeTone = tones[tone] || tones.emerald;
  const [gradient, textColor, bgColor] = activeTone.split(" text-");

  return (
    <div className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex items-start justify-between">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${gradient} text-white shadow-xl transition group-hover:scale-110`}
        >
          <Icon size={28} />
        </div>

        <span
          className={`rounded-full px-4 py-2 text-xs font-black ${bgColor} text-${textColor}`}
        >
          {badge}
        </span>
      </div>

      <h3 className="mt-7 text-5xl font-black text-slate-950">{value}</h3>
      <p className="mt-1 text-lg font-black text-slate-800">{title}</p>
      <p className="mt-4 text-sm font-semibold text-slate-500">{footer}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const current = (status || "").toLowerCase();

  const styles = {
    active: "bg-emerald-100 text-emerald-700",
    inactive: "bg-slate-100 text-slate-700",
    suspended: "bg-red-100 text-red-700",
    graduated: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black ${
        styles[current] || styles.inactive
      }`}
    >
      <BadgeCheck size={16} />
      {status || "inactive"}
    </span>
  );
}

function ActionButton({ icon: Icon, color, onClick }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700 hover:bg-blue-100",
    emerald: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
    green: "bg-green-50 text-green-700 hover:bg-green-100",
    red: "bg-red-50 text-red-600 hover:bg-red-100",
  };

  return (
    <button
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-2xl transition hover:-translate-y-0.5 ${colors[color]}`}
    >
      <Icon size={18} />
    </button>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
      <div className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl" />

        <div className="relative flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-7 py-6 text-white">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-white/70">
              GIU STUDENT CMS
            </p>
            <h2 className="mt-1 text-3xl font-black">{title}</h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-2xl bg-white/15 p-3 text-white transition hover:bg-white hover:text-[#065F46]"
          >
            <X />
          </button>
        </div>

        <div className="relative max-h-[72vh] overflow-y-auto p-7">
          {children}
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
      <p className="text-xs font-black uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-1 break-words font-black text-slate-900">
        {value || "N/A"}
      </p>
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
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100"
      />
    </div>
  );
}