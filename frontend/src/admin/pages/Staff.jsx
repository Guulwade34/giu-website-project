import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Briefcase,
  Edit,
  Eye,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  UserRound,
  Users,
  X,
} from "lucide-react";

import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

const emptyForm = {
  full_name: "",
  position: "",
  department: "",
  email: "",
  phone: "",
  bio: "",
  qualification: "",
  image: "",
  facebook: "",
  linkedin: "",
  twitter: "",
  status: "active",
};

export default function Staff() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [editingStaff, setEditingStaff] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/staff/list.php`);

      if (res.data.success) {
        setStaff(res.data.data || []);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredStaff = useMemo(() => {
    return staff.filter((item) =>
      `${item.full_name} ${item.position} ${item.department}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [staff, search]);

  const openCreate = () => {
    setEditingStaff(null);
    setForm(emptyForm);
    setImagePreview("");
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditingStaff(item);

    setForm({
      full_name: item.full_name || "",
      position: item.position || "",
      department: item.department || "",
      email: item.email || "",
      phone: item.phone || "",
      bio: item.bio || "",
      qualification: item.qualification || "",
      image: item.image || "",
      facebook: item.facebook || "",
      linkedin: item.linkedin || "",
      twitter: item.twitter || "",
      status: item.status || "active",
    });

    setImagePreview(
      item.image
        ? `${API}/uploads/staff/${item.image}`
        : ""
    );

    setShowModal(true);
  };

  const handleImageChange = (file) => {
    if (!file) return;

    setForm({ ...form, image: file });
    setImagePreview(URL.createObjectURL(file));
  };

  const saveStaff = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      if (editingStaff) {
        formData.append("id", editingStaff.id);
        formData.append("old_image", editingStaff.image || "");
      }

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key] ?? "");
      });

      await axios.post(
        editingStaff
          ? `${API}/staff/update.php`
          : `${API}/staff/create.php`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(
        editingStaff
          ? "Staff updated successfully"
          : "Staff created successfully"
      );

      setShowModal(false);
      setEditingStaff(null);
      setForm(emptyForm);
      setImagePreview("");

      fetchStaff();
    } catch (err) {
      console.log(err);
      alert("Failed to save staff");
    }
  };

  const deleteStaff = async (id) => {
    if (!confirm("Delete this staff member?")) return;

    try {
      await axios.post(`${API}/staff/delete.php`, {
        id,
      });

      fetchStaff();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AdminLayout
      title="Staff Management"
      subtitle="Manage university lecturers and staff"
    >
      <div className="space-y-8">

        {/* TOP BAR */}
        <div className="flex flex-col gap-4 rounded-[2rem] bg-white p-6 shadow-xl lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-3xl font-black text-[#065F46]">
              Staff Management
            </h1>

            <p className="mt-2 text-slate-500">
              Manage all GIU lecturers and academic staff.
            </p>
          </div>

          <div className="flex gap-3">

            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />

              <input
                type="text"
                placeholder="Search staff..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 outline-none"
              />
            </div>

            <button
              onClick={fetchStaff}
              className="rounded-2xl bg-slate-900 px-5 py-4 font-black text-white"
            >
              <RefreshCw size={18} />
            </button>

            <button
              onClick={openCreate}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-5 py-4 font-black text-white"
            >
              <Plus size={18} />
              Add Staff
            </button>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl">

          <div className="grid grid-cols-12 bg-slate-950 px-6 py-5 text-sm font-black uppercase text-white">
            <div className="col-span-3">Staff</div>
            <div className="col-span-2">Position</div>
            <div className="col-span-2">Department</div>
            <div className="col-span-2">Contact</div>
            <div>Status</div>
            <div>Actions</div>
          </div>

          {loading ? (
            <div className="p-10 text-center font-black">
              Loading...
            </div>
          ) : (
            filteredStaff.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 items-center border-b border-slate-100 px-6 py-5"
              >

                <div className="col-span-3 flex items-center gap-4">

                  <div className="h-16 w-16 overflow-hidden rounded-3xl">

                    {item.image ? (
                      <img
                        src={`${API}/uploads/staff/${item.image}`}
                        alt={item.full_name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                        <UserRound size={28} />
                      </div>
                    )}

                  </div>

                  <div>
                    <h3 className="font-black text-slate-900">
                      {item.full_name}
                    </h3>

                    <p className="text-sm text-slate-500">
                      GIU Staff
                    </p>
                  </div>

                </div>

                <div className="col-span-2 font-bold">
                  {item.position}
                </div>

                <div className="col-span-2">
                  {item.department}
                </div>

                <div className="col-span-2 text-sm">
                  <p>{item.email}</p>
                  <p>{item.phone}</p>
                </div>

                <div>
                  <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-black text-emerald-700">
                    {item.status}
                  </span>
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => setSelectedStaff(item)}
                    className="rounded-xl bg-blue-100 p-3 text-blue-700"
                  >
                    <Eye size={18} />
                  </button>

                  <button
                    onClick={() => openEdit(item)}
                    className="rounded-xl bg-emerald-100 p-3 text-emerald-700"
                  >
                    <Edit size={18} />
                  </button>

                  <button
                    onClick={() => deleteStaff(item.id)}
                    className="rounded-xl bg-red-100 p-3 text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-5">

            <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-white p-8">

              <div className="mb-8 flex items-center justify-between">

                <h2 className="text-3xl font-black text-[#065F46]">
                  {editingStaff ? "Edit Staff" : "Add Staff"}
                </h2>

                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-2xl bg-slate-100 p-3"
                >
                  <X />
                </button>

              </div>

              <form
                onSubmit={saveStaff}
                className="space-y-6"
              >

                {/* IMAGE */}
                <div className="flex justify-center">

                  <div className="text-center">

                    <div className="mx-auto h-40 w-40 overflow-hidden rounded-[2rem] bg-slate-100">

                      {imagePreview ? (
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white">
                          <UserRound size={70} />
                        </div>
                      )}

                    </div>

                    <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-5 py-3 font-black text-white">

                      <Upload size={18} />

                      Upload Image

                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) =>
                          handleImageChange(e.target.files[0])
                        }
                      />

                    </label>

                  </div>

                </div>

                {/* FORM */}
                <div className="grid gap-5 md:grid-cols-2">

                  <Input
                    label="Full Name"
                    value={form.full_name}
                    onChange={(v) =>
                      setForm({ ...form, full_name: v })
                    }
                  />

                  <Input
                    label="Position"
                    value={form.position}
                    onChange={(v) =>
                      setForm({ ...form, position: v })
                    }
                  />

                  <Input
                    label="Department"
                    value={form.department}
                    onChange={(v) =>
                      setForm({ ...form, department: v })
                    }
                  />

                  <Input
                    label="Qualification"
                    value={form.qualification}
                    onChange={(v) =>
                      setForm({ ...form, qualification: v })
                    }
                  />

                  <Input
                    label="Email"
                    value={form.email}
                    onChange={(v) =>
                      setForm({ ...form, email: v })
                    }
                  />

                  <Input
                    label="Phone"
                    value={form.phone}
                    onChange={(v) =>
                      setForm({ ...form, phone: v })
                    }
                  />

                </div>

                <textarea
                  value={form.bio}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      bio: e.target.value,
                    })
                  }
                  placeholder="Biography..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none"
                />

                <button className="w-full rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] py-4 font-black text-white">
                  {editingStaff
                    ? "Update Staff"
                    : "Save Staff"}
                </button>

              </form>

            </div>

          </div>
        )}

      </div>
    </AdminLayout>
  );
}

function Input({ label, value, onChange }) {
  return (
    <div>
      <label className="mb-2 block font-black">
        {label}
      </label>

      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none"
      />
    </div>
  );
}