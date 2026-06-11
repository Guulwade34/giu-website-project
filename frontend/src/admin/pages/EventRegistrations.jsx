import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Download,
  Eye,
  Mail,
  Phone,
  Search,
  TicketCheck,
  Users,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function EventRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const loadRegistrations = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/events/registrations.php`);

      if (res.data?.success) {
        setRegistrations(res.data.data || []);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to load registrations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRegistrations();
  }, []);

  const getEmailReplyLink = (item) => {
  const subject = `Re: ${item.event_title} Registration`;

  const body = `Dear ${item.full_name},

Thank you for registering for ${item.event_title}.

Your registration has been received successfully. We will contact you with any further updates about the event.

Best regards,
Gedo International University`;

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${
    item.email
  }&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
  const getWhatsappReplyLink = (item) => {
   const rawPhone = String(item.phone || "").replace(/\D/g, "");

let phone = rawPhone;

if (rawPhone.startsWith("0")) {
  phone = "252" + rawPhone.substring(1);
}

if (rawPhone.startsWith("61")) {
  phone = "252" + rawPhone;
}

    const text = `Dear ${item.full_name}, thank you for registering for ${item.event_title}. Your registration has been received successfully. We will contact you with any further updates. - Gedo International University`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const filtered = useMemo(() => {
    return registrations.filter((item) =>
      `${item.full_name || ""} ${item.email || ""} ${item.phone || ""} ${
        item.event_title || ""
      }`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [registrations, search]);

  const exportCSV = () => {
    const headers = ["Full Name", "Email", "Phone", "Event", "Message", "Date"];

    const rows = filtered.map((item) => [
      item.full_name,
      item.email,
      item.phone,
      item.event_title,
      item.message,
      item.created_at,
    ]);

    let csv =
      headers.join(",") +
      "\n" +
      rows.map((e) => e.map((x) => `"${x || ""}"`).join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", "event_registrations.csv");

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  const groupedEvents = useMemo(() => {
    const map = {};

    registrations.forEach((item) => {
      map[item.event_title] = (map[item.event_title] || 0) + 1;
    });

    return Object.entries(map);
  }, [registrations]);

  return (
    <AdminLayout
      title="Event Registrations"
      subtitle="Manage all event attendees and registration submissions."
    >
      <div className="space-y-8">
        {/* HERO */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-200/70">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-cyan-50" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute -bottom-24 left-24 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-7 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#065F46]/10 px-5 py-2 text-sm font-black text-[#065F46]">
                <TicketCheck size={17} />
                GIU Events CMS
              </div>

              <h1 className="mt-5 text-5xl font-black text-slate-950">
                Event{" "}
                <span className="bg-gradient-to-r from-[#065F46] to-[#0EA5E9] bg-clip-text text-transparent">
                  Registrations
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-slate-500">
                View students and visitors registered for university events,
                workshops, conferences and seminars.
              </p>
            </div>

            <button
              onClick={exportCSV}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-7 py-4 font-black text-white shadow-xl shadow-cyan-500/20 transition hover:-translate-y-1"
            >
              <Download size={20} />
              Export CSV
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Registrations"
            value={registrations.length}
            icon={Users}
          />

          <StatCard
            title="Events"
            value={groupedEvents.length}
            icon={CalendarDays}
          />

          <StatCard
            title="Today"
            value={
              registrations.filter((item) =>
                item.created_at?.includes(new Date().toISOString().split("T")[0])
              ).length
            }
            icon={TicketCheck}
          />

          <StatCard
            title="Filtered Results"
            value={filtered.length}
            icon={Search}
          />
        </div>

        {/* EVENT SUMMARY */}
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black text-slate-950">
                Event Summary
              </h2>

              <p className="mt-1 font-semibold text-slate-500">
                Registrations count per event.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {groupedEvents.map(([event, count]) => (
              <div
                key={event}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
              >
                <h3 className="line-clamp-2 text-lg font-black text-slate-900">
                  {event}
                </h3>

                <p className="mt-3 text-4xl font-black text-[#0EA5E9]">
                  {count}
                </p>

                <p className="mt-1 font-bold text-slate-500">
                  Registrations
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SEARCH */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:w-[420px]">
            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search attendee, email, event..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 pr-5 font-semibold outline-none shadow-sm transition focus:ring-4 focus:ring-cyan-100"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-200/70">
          <div className="hidden grid-cols-12 bg-gradient-to-r from-emerald-50 to-cyan-50 px-6 py-5 text-sm font-black uppercase tracking-wide text-slate-700 lg:grid">
            <div className="col-span-3">Attendee</div>
            <div className="col-span-3">Event</div>
            <div className="col-span-2">Phone</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-2 text-center">Actions</div>
          </div>

          {loading ? (
            <div className="p-16 text-center">
              <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-cyan-200 border-t-[#0EA5E9]" />
              <h2 className="mt-5 text-2xl font-black text-slate-800">
                Loading registrations...
              </h2>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-16 text-center">
              <TicketCheck className="mx-auto text-[#0EA5E9]" size={60} />

              <h2 className="mt-5 text-3xl font-black text-slate-900">
                No Registrations Found
              </h2>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="grid gap-5 border-b border-slate-100 p-6 transition hover:bg-cyan-50/40 lg:grid-cols-12 lg:items-center"
              >
                <div className="col-span-3">
                  <h3 className="text-lg font-black text-slate-950">
                    {item.full_name}
                  </h3>

                  <p className="mt-1 flex items-center gap-2 font-semibold text-slate-500">
                    <Mail size={15} />
                    {item.email}
                  </p>
                </div>

                <div className="col-span-3">
                  <p className="font-black text-slate-900">
                    {item.event_title}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="flex items-center gap-2 font-semibold text-slate-600">
                    <Phone size={15} />
                    {item.phone}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="font-bold text-slate-500">{item.created_at}</p>
                </div>

                <div className="col-span-2 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setSelected(item)}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition hover:bg-blue-100"
                  >
                    <Eye size={18} />
                  </button>

                  <a
                    href={getEmailReplyLink(item)}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition hover:bg-emerald-100"
                  >
                    <Mail size={18} />
                  </a>

                  <a
                    href={getWhatsappReplyLink(item)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-50 text-green-700 transition hover:bg-green-100"
                  >
                    <Phone size={18} />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {/* MODAL */}
        {selected && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm">
           <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
              <button
                onClick={() => setSelected(null)}
                className="absolute right-5 top-5 rounded-full bg-slate-100 p-3 text-slate-700"
              >
                <X size={20} />
              </button>

              <div className="bg-gradient-to-r from-[#065F46] to-[#0EA5E9] p-8 text-white">
                <h2 className="text-3xl font-black">Registration Details</h2>

                <p className="mt-2 font-semibold text-white/80">
                  View full attendee information.
                </p>
              </div>

              <div className="space-y-5 p-8">
                <Info label="Full Name" value={selected.full_name} />
                <Info label="Email" value={selected.email} />
                <Info label="Phone" value={selected.phone} />
                <Info label="Event" value={selected.event_title} />
                <Info label="Message" value={selected.message || "No message"} />
                <Info label="Registered At" value={selected.created_at} />

                <div className="grid gap-4 pt-3 md:grid-cols-2">
                  <a
  href={getEmailReplyLink(selected)}
  target="_blank"
  rel="noreferrer"
  onClick={(e) => {
    window.location.href = getEmailReplyLink(selected);
  }}
  className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0EA5E9] px-6 py-4 font-black text-white"
>
                    <Mail size={18} />
                    Send Email
                  </a>

                  <a
                    href={getWhatsappReplyLink(selected)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-green-500 px-6 py-4 font-black text-white"
                  >
                    <Phone size={18} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#065F46] to-[#0EA5E9] text-white shadow-xl">
        <Icon size={28} />
      </div>

      <h3 className="mt-7 text-5xl font-black text-slate-950">{value}</h3>

      <p className="mt-1 text-lg font-black text-slate-700">{title}</p>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
      <p className="text-xs font-black uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-2 break-words font-black text-slate-900">{value}</p>
    </div>
  );
}