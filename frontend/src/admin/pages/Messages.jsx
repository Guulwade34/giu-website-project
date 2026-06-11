import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Archive,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Download,
  Eye,
  Filter,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  User,
  X,
} from "lucide-react";
import AdminLayout from "../layout/AdminLayout";

const API = "https://giuwebsite.infinityfreeapp.com/giu-api";

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/contact/list.php`, {
        withCredentials: true,
      });

      if (res.data?.success) {
        const data = res.data.data || [];
        setMessages(data);
        if (!selected && data.length > 0) {
          setSelected(data[0]);
        }
      }
    } catch (error) {
      console.log("MESSAGES ERROR:", error);
      alert(error.response?.data?.message || "Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const unreadCount = messages.filter((m) => m.status === "unread").length;
  const readCount = messages.filter((m) => m.status === "read").length;

  const thisMonthCount = messages.filter((m) => {
    if (!m.created_at) return false;
    const date = new Date(m.created_at);
    const now = new Date();
    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }).length;

  const filteredMessages = useMemo(() => {
    return messages.filter((m) => {
      const text = `${m.full_name || ""} ${m.email || ""} ${m.phone || ""} ${
        m.subject || ""
      } ${m.message || ""}`.toLowerCase();

      const matchSearch = text.includes(search.toLowerCase());

      const matchTab =
        activeTab === "all" ||
        (activeTab === "unread" && m.status === "unread") ||
        (activeTab === "read" && m.status === "read");

      return matchSearch && matchTab;
    });
  }, [messages, search, activeTab]);

  const openMessage = async (message) => {
    setSelected(message);

    if (message.status !== "read") {
      try {
        await axios.post(
          `${API}/contact/update.php`,
          { id: message.id, status: "read" },
          { withCredentials: true }
        );

        setMessages((prev) =>
          prev.map((m) =>
            m.id === message.id ? { ...m, status: "read" } : m
          )
        );

        setSelected({ ...message, status: "read" });
      } catch (error) {
        console.log(error);
      }
    }
  };

  const markUnread = async (message) => {
    try {
      await axios.post(
        `${API}/contact/update.php`,
        { id: message.id, status: "unread" },
        { withCredentials: true }
      );

      setMessages((prev) =>
        prev.map((m) =>
          m.id === message.id ? { ...m, status: "unread" } : m
        )
      );

      setSelected({ ...message, status: "unread" });
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update message");
    }
  };

  const deleteMessage = async (id) => {
    if (!confirm("Delete this message?")) return;

    try {
      await axios.post(
        `${API}/contact/delete.php`,
        { id },
        { withCredentials: true }
      );

      setMessages((prev) => prev.filter((m) => m.id !== id));

      if (selected?.id === id) {
        const next = messages.find((m) => m.id !== id);
        setSelected(next || null);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete message");
    }
  };

  const exportCSV = () => {
    const headers = [
      "ID",
      "Full Name",
      "Email",
      "Phone",
      "Subject",
      "Message",
      "Status",
      "Created At",
    ];

    const rows = filteredMessages.map((m) => [
      m.id || "",
      m.full_name || "",
      m.email || "",
      m.phone || "",
      m.subject || "",
      m.message || "",
      m.status || "",
      m.created_at || "",
    ]);

    const csv =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows]
        .map((row) =>
          row
            .map((value) => `"${String(value).replaceAll('"', '""')}"`)
            .join(",")
        )
        .join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = "giu_contact_messages.csv";
    link.click();
  };

 const getEmailReplyLink = (message) => {
  const subject = `Re: ${message?.subject || "GIU Inquiry"}`;

  const body = `Dear ${message?.full_name || "Student"},

Thank you for contacting Gedo International University.

Regarding your message:
"${message?.message || ""}"

We are happy to assist you.

Best regards,
Gedo International University`;

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${
    message?.email || ""
  }&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

  const getWhatsappReplyLink = (message) => {
    const phone = String(message?.phone || "").replace(/[^0-9]/g, "");

    const text = `Dear ${
      message?.full_name || "Student"
    }, thank you for contacting Gedo International University regarding "${
      message?.subject || "your inquiry"
    }". We are happy to assist you.`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <AdminLayout
      title="Contact Messages"
      subtitle="Manage website communication and inquiries in one place."
    >
      <div className="space-y-8">
        {/* TOP HEADER */}
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-black text-slate-950">
                Contact Messages
              </h1>
              <span className="rounded-full bg-emerald-100 p-2 text-emerald-700">
                <MessageCircle size={22} />
              </span>
            </div>
            <p className="mt-2 font-semibold text-slate-500">
              Manage website communication and inquiries in one place.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative w-full sm:w-[360px]">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search messages, sender..."
                className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 font-semibold outline-none shadow-sm transition focus:ring-4 focus:ring-cyan-100"
              />
            </div>

            <button
              onClick={fetchMessages}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-black text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
            >
              <RefreshCw size={18} />
              Refresh
            </button>

            <button
              onClick={exportCSV}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-5 py-4 font-black text-white shadow-lg"
            >
              <Download size={18} />
              Export
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={Mail}
            title="Total Messages"
            value={messages.length}
            label="All time received"
            tone="emerald"
          />
          <StatCard
            icon={MessageCircle}
            title="Unread Messages"
            value={unreadCount}
            label="Require attention"
            tone="blue"
          />
          <StatCard
            icon={CheckCircle2}
            title="Read Messages"
            value={readCount}
            label="Already reviewed"
            tone="purple"
          />
          <StatCard
            icon={CalendarDays}
            title="This Month"
            value={thisMonthCount}
            label="Messages received"
            tone="orange"
          />
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.4fr_0.75fr]">
          {/* MESSAGE LIST */}
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-200/70">
            <div className="border-b border-slate-100 p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-2xl font-black text-slate-950">
                    All Messages{" "}
                    <span className="text-sm font-black text-emerald-600">
                      {filteredMessages.length} total
                    </span>
                  </h2>
                </div>

                <div className="flex gap-3">
                  <div className="relative w-full sm:w-[280px]">
                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search messages..."
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 font-semibold outline-none"
                    />
                  </div>

                  <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-black text-slate-700">
                    <Filter size={17} />
                    Filter
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-8">
                <Tab
                  label="All"
                  active={activeTab === "all"}
                  onClick={() => setActiveTab("all")}
                />
                <Tab
                  label="Unread"
                  count={unreadCount}
                  active={activeTab === "unread"}
                  onClick={() => setActiveTab("unread")}
                />
                <Tab
                  label="Read"
                  count={readCount}
                  active={activeTab === "read"}
                  onClick={() => setActiveTab("read")}
                />
              </div>
            </div>

            <div className="hidden grid-cols-12 border-b border-slate-100 bg-slate-50 px-6 py-4 text-sm font-black text-slate-500 lg:grid">
              <div className="col-span-4">Sender</div>
              <div className="col-span-4">Subject</div>
              <div className="col-span-2">Status</div>
              <div>Date</div>
              <div></div>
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
            ) : filteredMessages.length === 0 ? (
              <div className="p-16 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-50 text-cyan-600">
                  <Mail size={38} />
                </div>
                <h3 className="mt-5 text-2xl font-black text-slate-800">
                  No messages found
                </h3>
              </div>
            ) : (
              filteredMessages.map((message) => {
                const isActive = selected?.id === message.id;
                const isUnread = message.status === "unread";

                return (
                  <button
                    key={message.id}
                    onClick={() => openMessage(message)}
                    className={`grid w-full gap-5 border-b border-slate-100 p-6 text-left transition lg:grid-cols-12 lg:items-center ${
                      isActive
                        ? "bg-emerald-50"
                        : isUnread
                        ? "bg-cyan-50/50 hover:bg-cyan-50"
                        : "bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="col-span-4 flex items-center gap-4">
                      <Avatar name={message.full_name} />

                      <div>
                        <h3 className="font-black text-slate-950">
                          {message.full_name}
                        </h3>
                        <p className="text-sm font-semibold text-slate-500">
                          {message.email}
                        </p>
                      </div>
                    </div>

                    <div className="col-span-4">
                      <p className="font-black text-slate-900">
                        {message.subject || "No Subject"}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm font-semibold text-slate-500">
                        {message.message}
                      </p>
                    </div>

                    <div className="col-span-2">
                      <StatusBadge status={message.status} />
                    </div>

                    <div className="text-sm font-bold text-slate-500">
                      {message.created_at?.slice(0, 10)}
                    </div>

                    <div className="flex justify-end">
                      <ChevronRight className="text-slate-400" size={20} />
                    </div>
                  </button>
                );
              })
            )}

            <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-sm font-semibold text-slate-500">
              <span>
                Showing {filteredMessages.length} of {messages.length} messages
              </span>
              <span>Website Contact Form</span>
            </div>
          </div>

          {/* DETAILS PANEL */}
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/70 xl:sticky xl:top-28 xl:self-start">
            {selected ? (
              <>
                <div className="mb-6 flex items-center justify-between">
                  <button
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-2 font-black text-emerald-600"
                  >
                    <X size={17} />
                    Close
                  </button>

                  <div className="flex gap-3">
                    <button
                      onClick={() => markUnread(selected)}
                      className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"
                      title="Mark unread"
                    >
                      <Archive size={18} />
                    </button>

                    <button
                      onClick={() => deleteMessage(selected.id)}
                      className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Avatar name={selected.full_name} large />

                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-black text-slate-950">
                        {selected.full_name}
                      </h2>
                      <StatusBadge status={selected.status} />
                    </div>

                    <p className="mt-1 font-semibold text-slate-500">
                      {selected.email}
                    </p>

                    <div className="mt-4 space-y-2 text-sm font-semibold text-slate-600">
                      <p className="flex items-center gap-2">
                        <Phone size={15} />
                        {selected.phone || "No phone"}
                      </p>
                      <p className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        {selected.created_at || "No date"}
                      </p>
                      <p className="flex items-center gap-2">
                        <Globe size={15} />
                        Website Contact Form
                      </p>
                    </div>
                  </div>
                </div>

                <div className="my-6 h-px bg-slate-100" />

                <div>
                  <p className="text-sm font-black text-slate-500">Subject</p>
                  <p className="mt-2 flex items-center gap-2 text-lg font-black text-slate-900">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {selected.subject || "No Subject"}
                  </p>
                </div>

                <div className="mt-8">
                  <p className="text-sm font-black text-slate-500">Message</p>
                  <p className="mt-4 whitespace-pre-line leading-8 text-slate-700">
                    {selected.message}
                  </p>
                </div>

                <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
                  <InfoBox label="Status" value={selected.status} />
                  <InfoBox label="Source" value="Website Contact Form" />
                </div>

                <div className="mt-6 flex gap-3">
                  <a
                    href={getEmailReplyLink(selected)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#065F46] to-[#0CACEF] px-4 py-4 font-black text-white"
                  >
                    <Mail size={17} />
                    Reply Email
                  </a>

                  <a
                    href={getWhatsappReplyLink(selected)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-50 px-4 py-4 font-black text-emerald-700"
                  >
                    <Phone size={17} />
                    WhatsApp
                  </a>
                </div>
              </>
            ) : (
              <div className="p-10 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-50 text-cyan-600">
                  <Eye size={38} />
                </div>
                <h3 className="mt-5 text-2xl font-black text-slate-800">
                  Select a message
                </h3>
                <p className="mt-2 text-slate-500">
                  Choose a message from the list to view details.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ icon: Icon, title, value, label, tone }) {
  const tones = {
    emerald: "from-emerald-500 to-green-600",
    blue: "from-blue-500 to-cyan-500",
    purple: "from-purple-500 to-violet-600",
    orange: "from-orange-400 to-amber-500",
  };

  return (
    <div className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex items-start gap-5">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${
            tones[tone] || tones.emerald
          } text-white shadow-xl transition group-hover:scale-110`}
        >
          <Icon size={30} />
        </div>

        <div>
          <p className="font-black text-slate-600">{title}</p>
          <h3 className="mt-1 text-4xl font-black text-slate-950">
            {value}
          </h3>
          <p className="mt-2 text-sm font-semibold text-slate-500">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}

function Tab({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative pb-3 text-sm font-black transition ${
        active ? "text-emerald-600" : "text-slate-500 hover:text-slate-900"
      }`}
    >
      {label}
      {typeof count === "number" && (
        <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">
          {count}
        </span>
      )}

      {active && (
        <span className="absolute bottom-0 left-0 h-1 w-full rounded-full bg-emerald-500" />
      )}
    </button>
  );
}

function Avatar({ name, large = false }) {
  const initials = (name || "GIU")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-emerald-100 font-black text-emerald-700 ${
        large ? "h-16 w-16 text-2xl" : "h-12 w-12 text-lg"
      }`}
    >
      {initials}
    </div>
  );
}

function StatusBadge({ status }) {
  const isUnread = status === "unread";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black ${
        isUnread
          ? "bg-emerald-100 text-emerald-700"
          : "bg-blue-100 text-blue-700"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isUnread ? "bg-emerald-500" : "bg-blue-500"
        }`}
      />
      {isUnread ? "Unread" : "Read"}
    </span>
  );
}

function InfoBox({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-black uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-2 font-black text-slate-900">{value || "N/A"}</p>
    </div>
  );
}