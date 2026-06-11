import { useEffect, useState } from "react";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap,
  Newspaper,
  ShieldCheck,
  Users,
  Home,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../layout/AdminLayout";


export default function Dashboard() {
  const [stats, setStats] = useState({
    applicants: 0,
    news: 0,
    events: 0,
    staff: 0,
  });

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await api.get("/admin/dashboard.php", {
          withCredentials: true,
        });

        if (res.data.success) {
          setStats(res.data.data);
        }
      } catch (err) {
        console.log(err);
      }
    }

    loadStats();
  }, []);

  return (
    <AdminLayout
      title="Dashboard Overview"
      subtitle="Welcome back, manage GIU website content."
    >
      <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#065F46] via-[#0CACEF] to-[#032B44] p-8 text-white shadow-2xl">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
              <ShieldCheck size={16} />
              Secure Admin Dashboard
            </span>

            <h2 className="mt-6 text-4xl font-black md:text-5xl">
              Manage Admissions, News, Events & Website Content
            </h2>

            <p className="mt-4 max-w-2xl leading-8 text-white/85">
              This premium control panel helps GIU administrators manage
              applications, academic data, news, events, and website content.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/20 bg-white/10 p-6 backdrop-blur-xl">
            <GraduationCap size={42} className="text-cyan-100" />
            <h3 className="mt-5 text-3xl font-black">GIU Website CMS</h3>
            <p className="mt-3 text-white/80">
              Real-time data management connected to MySQL backend.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Applicants" value={stats.applicants} icon={FileText} />
        <StatCard title="News" value={stats.news} icon={Newspaper} />
        <StatCard title="Events" value={stats.events} icon={CalendarDays} />
        <StatCard title="Staff" value={stats.staff} icon={Users} />
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[2.5rem] bg-white p-7 shadow-xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-black text-[#065F46]">
                Recent Activity
              </h3>
              <p className="text-sm font-semibold text-slate-500">
                Latest system updates and admissions activity.
              </p>
            </div>

            <BarChart3 className="text-[#0CACEF]" />
          </div>

          <div className="space-y-4">
            <Activity title="New admission application submitted" time="Just now" />
            <Activity title="News article drafted" time="12 min ago" />
            <Activity title="Event registration updated" time="35 min ago" />
            <Activity title="Staff profile reviewed" time="1 hour ago" />
          </div>
        </div>

        <div className="rounded-[2.5rem] bg-white p-7 shadow-xl">
          <h3 className="text-2xl font-black text-[#065F46]">
            Quick Actions
          </h3>

          <div className="mt-6 space-y-4">
            <QuickAction to="/admin/applicants" title="View Applicants" icon={FileText} />
            <QuickAction to="/admin/news" title="Create News" icon={Newspaper} />
            <QuickAction to="/admin/events" title="Add Event" icon={CalendarDays} />
            <QuickAction to="/admin/programs" title="Manage Programs" icon={BookOpen} />

            <QuickAction
  to="/admin/home-settings"
  title="Home Settings"
  icon={Home}
/>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-[2rem] border border-cyan-100 bg-white p-6 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl">
      <div className="flex items-center justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#065F46] to-[#0CACEF] text-white shadow-lg">
          <Icon size={26} />
        </div>

        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-black text-[#0CACEF]">
          Live
        </span>
      </div>

      <h3 className="mt-6 text-4xl font-black text-[#065F46]">{value}</h3>
      <p className="mt-1 font-bold text-slate-500">{title}</p>
    </div>
  );
}

function Activity({ title, time }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
      <div className="flex items-center gap-3">
        <div className="h-3 w-3 rounded-full bg-[#0CACEF]" />
        <p className="font-bold text-slate-700">{title}</p>
      </div>

      <span className="text-sm font-semibold text-slate-400">{time}</span>
    </div>
  );
}

function QuickAction({ to, title, icon: Icon }) {
  return (
    <Link
      to={to}
      className="flex w-full items-center justify-between rounded-2xl bg-slate-50 p-4 font-black text-slate-700 transition hover:bg-[#0CACEF] hover:text-white"
    >
      <span className="flex items-center gap-3">
        <Icon size={20} />
        {title}
      </span>

      <span>→</span>
    </Link>
  );
}