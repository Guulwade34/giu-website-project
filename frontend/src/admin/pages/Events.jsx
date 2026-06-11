import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Clock,
  Edit,
  Eye,
  Image,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Star,
  TicketCheck,
  Trash2,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const emptyForm = {
    title: "",
    slug: "",
    excerpt: "",
    description: "",
    image: "",
    category: "",
    location: "",
    event_date: "",
    event_time: "",
    registration_open: 0,
    registration_start: "",
    registration_end: "",
    featured: 0,
    status: "published",
  };

  const [form, setForm] = useState(emptyForm);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/events/list.php`, {
        withCredentials: true,
      });

      if (res.data?.success) {
        setEvents(Array.isArray(res.data.data) ? res.data.data : []);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((item) =>
      `${item.title || ""} ${item.category || ""} ${item.location || ""} ${
        item.status || ""
      }`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [events, search]);

  const openCreate = () => {
    setEditingEvent(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditingEvent(item);
    setForm({
      title: item.title || "",
      slug: item.slug || "",
      excerpt: item.excerpt || "",
      description: item.description || "",
      image: "",
      category: item.category || "",
      location: item.location || "",
      event_date: item.event_date || "",
      event_time: item.event_time || "",
      registration_open: Number(item.registration_open || 0),
      registration_start: item.registration_start || "",
      registration_end: item.registration_end || "",
      featured: Number(item.featured || 0),
      status: item.status || "published",
    });
    setShowModal(true);
  };

  const saveEvent = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      if (editingEvent) {
        formData.append("id", editingEvent.id);
      }

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      await axios.post(
        editingEvent ? `${API}/events/update.php` : `${API}/events/create.php`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      setShowModal(false);
      setEditingEvent(null);
      setForm(emptyForm);
      fetchEvents();

      alert(editingEvent ? "Event updated successfully" : "Event created successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save event");
    }
  };

  const deleteEvent = async (id) => {
    if (!confirm("Delete this event?")) return;

    try {
      await axios.post(
        `${API}/events/delete.php`,
        { id },
        { withCredentials: true }
      );

      fetchEvents();
      alert("Event deleted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete event");
    }
  };

  const publishedCount = events.filter((e) => e.status === "published").length;
  const featuredCount = events.filter((e) => Number(e.featured) === 1).length;
  const registrationCount = events.filter(
    (e) => Number(e.registration_open) === 1
  ).length;

  return (
    <AdminLayout
      title="Events Management"
      subtitle="Create, publish and manage GIU website events."
    >
      <div className="space-y-8">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h1 className="text-4xl font-black text-slate-950">
              Events{" "}
              <span className="bg-gradient-to-r from-[#065F46] to-[#0CACEF] bg-clip-text text-transparent">
                Management
              </span>
            </h1>
            <p className="mt-2 font-semibold text-slate-500">
              Manage events, registration status, location, schedule and publication.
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
                placeholder="Search events, category, location..."
                className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 font-semibold outline-none shadow-sm transition focus:border-cyan-300 focus:ring-4 focus:ring-cyan-100"
              />
            </div>

            <button
              onClick={openCreate}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-6 py-4 font-black text-white shadow-xl shadow-cyan-500/20 transition hover:-translate-y-0.5"
            >
              <Plus size={18} />
              Add Event
            </button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Events" value={events.length} icon={CalendarDays} />
          <StatCard title="Published" value={publishedCount} icon={TicketCheck} />
          <StatCard title="Featured" value={featuredCount} icon={Star} />
          <StatCard title="Registration Open" value={registrationCount} icon={Clock} />
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-200/80">
          <div className="hidden grid-cols-12 rounded-2xl bg-gradient-to-r from-emerald-50 to-cyan-50 px-6 py-5 text-sm font-black uppercase tracking-wide text-slate-950 lg:grid">
            <div className="col-span-4">Event</div>
            <div className="col-span-2">Schedule</div>
            <div className="col-span-2">Location</div>
            <div>Status</div>
            <div>Register</div>
            <div>Featured</div>
            <div className="text-center">Actions</div>
          </div>

          {loading ? (
            <div className="p-10 text-center font-black text-slate-500">
              Loading events...
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="p-16 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-50 text-cyan-600">
                <CalendarDays size={38} />
              </div>
              <h3 className="mt-5 text-2xl font-black text-slate-800">
                No events found
              </h3>
            </div>
          ) : (
            filteredEvents.map((item) => (
              <div
                key={item.id}
                className="grid gap-5 border-b border-slate-100 p-6 transition hover:bg-cyan-50/40 lg:grid-cols-12 lg:items-center"
              >
                <div className="col-span-4 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white shadow-xl">
                    {item.image ? (
                      <img
                        src={`${API}/uploads/events/${item.image}`}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Image size={30} />
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-black capitalize text-slate-950">
                      {item.title}
                    </h3>
                    <p className="line-clamp-1 text-sm font-bold text-slate-500">
                      {item.category || "General Event"}
                    </p>
                  </div>
                </div>

                <div className="col-span-2 space-y-1 font-bold text-slate-700">
                  <p className="flex items-center gap-2">
                    <CalendarDays size={15} />
                    {item.event_date || "No date"}
                  </p>
                  <p className="flex items-center gap-2 text-slate-500">
                    <Clock size={15} />
                    {item.event_time || "No time"}
                  </p>
                </div>

                <div className="col-span-2 flex items-center gap-2 font-bold text-slate-700">
                  <MapPin size={16} />
                  {item.location || "GIU Campus"}
                </div>

                <StatusBadge value={item.status} />

                <MiniBadge
                  active={Number(item.registration_open) === 1}
                  yes="Open"
                  no="Closed"
                />

                <MiniBadge
                  active={Number(item.featured) === 1}
                  yes="Yes"
                  no="No"
                />

                <div className="flex items-center justify-center gap-2">
                  <ActionButton icon={Eye} color="blue" onClick={() => setSelectedEvent(item)} />
                  <ActionButton icon={Edit} color="emerald" onClick={() => openEdit(item)} />
                  <ActionButton icon={Trash2} color="red" onClick={() => deleteEvent(item.id)} />
                </div>
              </div>
            ))
          )}
        </div>

        {selectedEvent && (
          <Modal title="Event Details" onClose={() => setSelectedEvent(null)}>
            <div className="mb-6 rounded-3xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] p-5 text-white">
              <h3 className="text-2xl font-black">{selectedEvent.title}</h3>
              <p className="font-semibold text-white/80">
                {selectedEvent.category || "General Event"}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Info label="Title" value={selectedEvent.title} />
              <Info label="Slug" value={selectedEvent.slug} />
              <Info label="Category" value={selectedEvent.category} />
              <Info label="Location" value={selectedEvent.location} />
              <Info label="Event Date" value={selectedEvent.event_date} />
              <Info label="Event Time" value={selectedEvent.event_time} />
              <Info label="Status" value={selectedEvent.status} />
              <Info
                label="Registration"
                value={
                  Number(selectedEvent.registration_open) === 1
                    ? "Open"
                    : "Closed"
                }
              />
              <Info label="Registration Start" value={selectedEvent.registration_start} />
              <Info label="Registration End" value={selectedEvent.registration_end} />
              <Info
                label="Featured"
                value={Number(selectedEvent.featured) === 1 ? "Yes" : "No"}
              />
            </div>

            <div className="mt-4">
              <Info label="Excerpt" value={selectedEvent.excerpt} />
            </div>

            <div className="mt-4">
              <Info label="Description" value={selectedEvent.description} />
            </div>
          </Modal>
        )}

        {showModal && (
          <Modal
            title={editingEvent ? "Edit Event" : "Add Event"}
            onClose={() => {
              setShowModal(false);
              setEditingEvent(null);
              setForm(emptyForm);
            }}
          >
            <form onSubmit={saveEvent} className="grid gap-6">
              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Title"
                  value={form.title}
                  onChange={(v) => setForm({ ...form, title: v })}
                  required
                />

                <Input
                  label="Slug"
                  value={form.slug}
                  onChange={(v) => setForm({ ...form, slug: v })}
                  placeholder="Leave empty to auto-generate"
                />

                <Input
                  label="Category"
                  value={form.category}
                  onChange={(v) => setForm({ ...form, category: v })}
                />

                <Input
                  label="Location"
                  value={form.location}
                  onChange={(v) => setForm({ ...form, location: v })}
                />

                <Input
                  type="date"
                  label="Event Date"
                  value={form.event_date}
                  onChange={(v) => setForm({ ...form, event_date: v })}
                />

                <Input
                  label="Event Time"
                  value={form.event_time}
                  onChange={(v) => setForm({ ...form, event_time: v })}
                  placeholder="10:00 AM"
                />

                <Input
                  type="date"
                  label="Registration Start"
                  value={form.registration_start}
                  onChange={(v) =>
                    setForm({ ...form, registration_start: v })
                  }
                />

                <Input
                  type="date"
                  label="Registration End"
                  value={form.registration_end}
                  onChange={(v) => setForm({ ...form, registration_end: v })}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-slate-700">
                  Event Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setForm({ ...form, image: e.target.files[0] })
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
                />
              </div>

              <textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Short event excerpt..."
                className="min-h-[100px] rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
              />

              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Full event description..."
                className="min-h-[180px] rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:ring-4 focus:ring-cyan-100"
              />

              <div className="grid gap-5 md:grid-cols-3">
                <Select
                  label="Status"
                  value={form.status}
                  onChange={(v) => setForm({ ...form, status: v })}
                  options={[
                    ["published", "Published"],
                    ["draft", "Draft"],
                  ]}
                />

                <Select
                  label="Registration"
                  value={form.registration_open}
                  onChange={(v) =>
                    setForm({ ...form, registration_open: Number(v) })
                  }
                  options={[
                    [0, "Closed"],
                    [1, "Open"],
                  ]}
                />

                <Select
                  label="Featured"
                  value={form.featured}
                  onChange={(v) => setForm({ ...form, featured: Number(v) })}
                  options={[
                    [0, "Not Featured"],
                    [1, "Featured"],
                  ]}
                />
              </div>

              <button className="rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-4 font-black text-white">
                {editingEvent ? "Update Event" : "Save Event"}
              </button>
            </form>
          </Modal>
        )}
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white shadow-xl transition group-hover:scale-110">
        <Icon size={28} />
      </div>
      <h3 className="mt-7 text-5xl font-black text-slate-950">{value}</h3>
      <p className="mt-1 text-lg font-black text-slate-800">{title}</p>
    </div>
  );
}

function StatusBadge({ value }) {
  return (
    <div>
      <span
        className={`rounded-full px-4 py-2 text-sm font-black ${
          value === "published"
            ? "bg-emerald-100 text-emerald-700"
            : "bg-slate-100 text-slate-700"
        }`}
      >
        {value || "draft"}
      </span>
    </div>
  );
}

function MiniBadge({ active, yes, no }) {
  return (
    <div>
      <span
        className={`rounded-full px-4 py-2 text-sm font-black ${
          active
            ? "bg-cyan-100 text-cyan-700"
            : "bg-slate-100 text-slate-700"
        }`}
      >
        {active ? yes : no}
      </span>
    </div>
  );
}

function ActionButton({ icon: Icon, color, onClick }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700 hover:bg-blue-100",
    emerald: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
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
              GIU EVENTS CMS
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

function Input({ label, value, onChange, placeholder, required, type = "text" }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100"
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
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-800 outline-none transition focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100"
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